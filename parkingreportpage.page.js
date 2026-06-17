class parkingreport{
    constructor(page){
        this.reportlink=page.getByRole("link", { name: "Reports" })
        this.betweendatereport=page.getByRole("link",{name:"Between Dates Reports"})
        this.fromdate=page.locator('//input[@name="fromdate"]')
        this.todate=page.locator('//input[@name="todate"]')
        this.submitbtn=page.getByRole("button",{name:"Submit"})
    }
}
export default parkingreport
