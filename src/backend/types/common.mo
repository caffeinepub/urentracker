module {
  public type UserId = Principal;
  public type Timestamp = Int;

  public type Role = {
    #employee;
    #project_leader;
  };

  public type WeekKey = {
    year : Nat;
    week : Nat;
  };

  public type DayOfWeek = {
    #monday;
    #tuesday;
    #wednesday;
    #thursday;
    #friday;
  };
};
