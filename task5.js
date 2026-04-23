class Hobby {
    constructor(name, isIndoor, weeklyHours) {
        this.name = name;
        this.isIndoor = isIndoor;
        this.weeklyHours = weeklyHours;
    }

    describe(){
        console.log("My hobby is " +this.name +". It's an " + (this.isIndoor ? "indoor" : "outdoor") + 
    " activity, and I spend "+ this.weeklyHours +" hours per week on it" )
    }
}

const chess = new Hobby("Chess", true, 7);
const dnd = new Hobby("dnd", true, "4");

chess.describe();
dnd.describe();