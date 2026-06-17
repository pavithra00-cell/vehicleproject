class searchvehicle{
    constructor(page){
        this.searchvehiclelink=page.getByRole("link",{name:"Search Vehicle "})
        this.searchbypno=page.locator(".form-control")
        this.searchbtn=page.getByRole("button",{name:"Search"})
    }
}
export default searchvehicle
