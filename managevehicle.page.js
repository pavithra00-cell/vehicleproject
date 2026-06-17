class managevehicle{
    constructor(page){
        this.mvdropdown=page.getByText("Manage Vehicle").first()
        this.moutgoingvehicle=page.getByRole("link",{name:"Manage Out Vehicle"})
        this.viewbtn=page.getByRole("link",{name:"View"}).last()
    }
}
export default managevehicle
