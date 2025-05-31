import * as errorService from "@services/errorService";
import {InvalidInputError} from "@errors/InvalidInputError";

describe("ErrorService", () => {
    it("Create app error: internal server error", () => {
        const modelError=errorService.createAppError("");
        expect(modelError.message).toEqual("Internal Server Error");
        expect(modelError.code).toEqual(500);
        expect(modelError.name).toEqual("InternalServerError");
    });
    it("Create app error: Invalid input", () => {
        const modelError=errorService.createAppError(new InvalidInputError("BadRequest"));
        expect(modelError.message).toEqual("BadRequest");
        expect(modelError.code).toEqual(400);
        expect(modelError.name).toEqual("BadRequest");
    });

})