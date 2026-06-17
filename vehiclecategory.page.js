class vehiclecategory{
    constructor(page){
       this.addvehicle=page.locator('//a[@href="add-category.php"]')
       this.vlink=page.getByText("Vehicle Category").first()
       this.vcategory=page.getByPlaceholder("Vehicle Category")
       this.addbtn=page.locator('//button[@type="submit"]')
       this.mcategory=page.getByText("Manage Category").first()
    }
}
export default vehiclecategory
