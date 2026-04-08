import { useActor, useInternetIdentity } from "@caffeineai/core-infrastructure";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { createActor } from "../backend";
import { Role, type UserPublic } from "../types";

export function useAuth() {
  const { identity, login, clear, loginStatus, isInitializing } =
    useInternetIdentity();
  const { actor, isFetching: actorFetching } = useActor(createActor);
  const queryClient = useQueryClient();

  const isAuthenticated = !!identity && loginStatus === "success";

  const { data: user, isLoading: profileLoading } = useQuery<UserPublic | null>(
    {
      queryKey: ["myProfile"],
      queryFn: async () => {
        if (!actor) return null;
        return actor.getMyProfile();
      },
      enabled: !!actor && !actorFetching && isAuthenticated,
    },
  );

  const registerMutation = useMutation({
    mutationFn: async ({ name, role }: { name: string; role: Role }) => {
      if (!actor) throw new Error("Actor niet beschikbaar");
      return actor.registerUser({ name, role });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["myProfile"] });
    },
  });

  const isProjectLeader = user?.role === Role.project_leader;
  const isEmployee = user?.role === Role.employee;

  return {
    user,
    role: user?.role ?? null,
    isAuthenticated,
    isProjectLeader,
    isEmployee,
    isInitializing: isInitializing || actorFetching,
    profileLoading,
    login,
    logout: clear,
    identity,
    loginStatus,
    registerUser: registerMutation.mutateAsync,
    isRegistering: registerMutation.isPending,
  };
}
