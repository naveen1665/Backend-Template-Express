export class GeneralResponse {
  constructor(success, data, statuscode = 200, message) {
    this.success = success;
    this.data = data;
    this.statuscode = statuscode;
    this.message = message ?? "Sucess";
  }
}
