import Map "mo:core/Map";
import Time "mo:core/Time";
import Runtime "mo:core/Runtime";
import Principal "mo:core/Principal";
import UserLib "../lib/users";
import UserTypes "../types/users";
import Common "../types/common";

/// Mixin exposing the user registration and onboarding API
mixin (
  users : Map.Map<Common.UserId, UserTypes.User>,
) {
  /// Register the calling principal as a new user (employee or project_leader)
  public shared ({ caller }) func registerUser(req : UserTypes.RegisterUserRequest) : async UserTypes.UserPublic {
    if (caller.isAnonymous()) {
      Runtime.trap("Niet geautoriseerd: aanmelden vereist");
    };
    UserLib.register(users, caller, req, Time.now());
  };

  /// Get public profile of a user by principal
  public query func getUser(id : Common.UserId) : async ?UserTypes.UserPublic {
    UserLib.getUser(users, id);
  };

  /// List all registered users (project leader only)
  public shared query ({ caller }) func listUsers() : async [UserTypes.UserPublic] {
    if (not UserLib.isProjectLeader(users, caller)) {
      Runtime.trap("Niet geautoriseerd: alleen projectleider");
    };
    UserLib.listUsers(users);
  };

  /// Get the current caller's own profile
  public shared query ({ caller }) func getMyProfile() : async ?UserTypes.UserPublic {
    UserLib.getUser(users, caller);
  };
};
