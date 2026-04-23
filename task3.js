const hobby = {
    name: "Hobby",
    isIndoor: true,
    weeklyHours: 14,
    tools: ["PC", "software"],
    getHobbySummary: () => "I enjoy " +this.name +". It's an" + (this.isIndoor ? "indoor" : "outdoor") + 
    " hobby. I spend about "+ this.weeklyHours +" hours per week using tools like: " +
     this.tools

}

console.log("I enjoy " +hobby.name +". It's an " + (hobby.isIndoor ? "indoor" : "outdoor") + 
    " hobby. I spend about "+ hobby.weeklyHours +" hours per week using tools like: " +
     hobby.tools);

console.log(hobby.getHobbySummary());
