
class AdminLogin {

    constructor(page) {
        this.page = page;

        this.adminLink = page.getByText("Admin");
        this.ustf = page.getByPlaceholder("Username");
        this.pswtf = page.getByPlaceholder("Password");
        this.siginbtn = page.locator("button[type='submit']");
    }
}
export default AdminLogin










// class adminlogin{
//     constructor(page){
//         this.ustf=page.getByPlaceholder("Username")
//         this.pswtf=page.locator('//input[@name="password"]')
//         this.siginbtn=page.locator('//button[@type="submit"]')
//     }
// }
// export default adminlogin
