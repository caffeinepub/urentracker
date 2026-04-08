import Map "mo:core/Map";
import Iter "mo:core/Iter";
import UserTypes "../types/users";
import Common "../types/common";

module {
  public func register(
    users : Map.Map<Common.UserId, UserTypes.User>,
    id : Common.UserId,
    req : UserTypes.RegisterUserRequest,
    now : Common.Timestamp,
  ) : UserTypes.UserPublic {
    let user : UserTypes.User = {
      id;
      var name = req.name;
      var role = req.role;
      registeredAt = now;
    };
    users.add(id, user);
    toPublic(user);
  };

  public func getUser(
    users : Map.Map<Common.UserId, UserTypes.User>,
    id : Common.UserId,
  ) : ?UserTypes.UserPublic {
    switch (users.get(id)) {
      case (?user) ?toPublic(user);
      case null null;
    };
  };

  public func listUsers(
    users : Map.Map<Common.UserId, UserTypes.User>,
  ) : [UserTypes.UserPublic] {
    users.values().map<UserTypes.User, UserTypes.UserPublic>(toPublic).toArray();
  };

  public func getRole(
    users : Map.Map<Common.UserId, UserTypes.User>,
    id : Common.UserId,
  ) : ?Common.Role {
    switch (users.get(id)) {
      case (?user) ?user.role;
      case null null;
    };
  };

  public func isProjectLeader(
    users : Map.Map<Common.UserId, UserTypes.User>,
    id : Common.UserId,
  ) : Bool {
    switch (users.get(id)) {
      case (?user) user.role == #project_leader;
      case null false;
    };
  };

  public func toPublic(user : UserTypes.User) : UserTypes.UserPublic {
    {
      id = user.id;
      name = user.name;
      role = user.role;
      registeredAt = user.registeredAt;
    };
  };
};
