class ApiResponse {
    constructor(statusCode , data ,messag = "Sucsess"){
        this.statusCode = statusCode
        this.data = data
        this.message = this.message
        this.success = statusCode < 400
    }
}