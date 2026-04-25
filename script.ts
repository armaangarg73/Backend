// In memory DB
// mtlb save('user-1' , {fname , lname})

// HashMap (key , Value)
// String String

type UserID = string;

interface User {
  id: UserID;
  fname: string;
  lname?: string; // ? -> makes it optional
  email: string;
  contact: {
    mobile: string;
  };
  address: {
    street: number;
    pin: number;
    country: string;
  };
}

class InMemoryDB {
  private _db: Map<UserID, User>;
  constructor() {}

  public insertUser(data: User): UserID {
    if (this._db.has(data.id)) {
      throw new Error(`User with ID ${data.id} already exists`);
    }
    this._db.set(data.id, data);
    return data.id;
  }

  // Omit tb use krte hai jb hme koi property use na krni ho

  public updateUser(id: UserID, updateData: Omit<User, "id">) {
    if (!this._db.has(id))
      throw new Error(`User with ID ${id} does not exists`);
    this._db.set(id, { ...updateData, id }); // jo id field missing hai voh mai yehi vali hi insert krdunga
    return true;
  }

  public getUser(id: UserID): User {
    if(!this._db.has(id)){
      throw new Error(`User with ID ${id} does not exists`);
    }
    return this._db.get(id)!
  }
}

const myDB = new InMemoryDB();
myDB.insertUser({
  id: "1",
  fname: "Armaan",
  email: "armaangarg6@hmail.com",
  contact: {
    mobile: "989798",
  },
  address: {
    country: "In",
    pin: 125001,
    street: 1,
  },
});
