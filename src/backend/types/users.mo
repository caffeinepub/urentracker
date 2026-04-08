import Common "common";

module {
  public type User = {
    id : Common.UserId;
    var name : Text;
    var role : Common.Role;
    registeredAt : Common.Timestamp;
  };

  public type UserPublic = {
    id : Common.UserId;
    name : Text;
    role : Common.Role;
    registeredAt : Common.Timestamp;
  };

  public type RegisterUserRequest = {
    name : Text;
    role : Common.Role;
  };
};
