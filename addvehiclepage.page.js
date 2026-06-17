class addvehicle {

    constructor(page) {
       this.addvehiclelink = page.getByRole("link", { name: "Add Vehicle" })
        this.categoryDropdown = page.locator("#catename");
        this.vcompany = page.getByPlaceholder("Vehicle Company");
        this.regnumber = page.locator("#vehreno");
        this.owner_name = page.getByPlaceholder("Owner Name");
        this.owner_cnumber = page.getByPlaceholder("Owner Contact Number");
        this.addbtn = page.getByRole("button", { name: "Add" });
        this.manegevehicle = page.locator(".dropdown-toggle").first();
        this.mincomingvehilce=page.getByRole("link",{name:"Manage In  Vehicle"})
    }
}

export default addvehicle;