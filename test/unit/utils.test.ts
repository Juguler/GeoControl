import {
  findOrThrowNotFound,
  throwConflictIfFound,
  parseISODateParamToUTC,
  parseStringArrayParam,
} from "@utils";
import { NotFoundError } from "@models/errors/NotFoundError";
import { ConflictError } from "@models/errors/ConflictError";

describe("findOrThrowNotFound", () => {
  it("returns the found item", () => {
    const arr = [{ id: 1 }, { id: 2 }];
    expect(findOrThrowNotFound(arr, (x) => x.id === 2, "not found")).toEqual({ id: 2 });
  });

  it("throws NotFoundError if not found", () => {
    const arr = [{ id: 1 }];
    expect(() => findOrThrowNotFound(arr, (x) => x.id === 2, "not found")).toThrow(NotFoundError);
  });
});

describe("throwConflictIfFound", () => {
  it("throws ConflictError if found", () => {
    const arr = [{ id: 1 }];
    expect(() => throwConflictIfFound(arr, (x) => x.id === 1, "conflict")).toThrow(ConflictError);
  });

  it("does nothing if not found", () => {
    const arr = [{ id: 1 }];
    expect(() => throwConflictIfFound(arr, (x) => x.id === 2, "conflict")).not.toThrow();
  });
});

describe("parseISODateParamToUTC", () => {
  it("returns undefined if param is not a string", () => {
    expect(parseISODateParamToUTC(123)).toBeUndefined();
    expect(parseISODateParamToUTC(undefined)).toBeUndefined();
  });

  it("returns undefined if date is invalid", () => {
    expect(parseISODateParamToUTC("not-a-date")).toBeUndefined();
  });

  it("parses a valid ISO string", () => {
    const dateStr = "2023-01-01T12:00:00.000Z";
    const result = parseISODateParamToUTC(dateStr);
    expect(result).toBeInstanceOf(Date);
    expect(result?.toISOString()).toBe("2023-01-01T12:00:00.000Z");
  });

  it("decodes URI and parses", () => {
    const encoded = encodeURIComponent("2023-01-01T12:00:00.000Z");
    const result = parseISODateParamToUTC(encoded);
    expect(result?.toISOString()).toBe("2023-01-01T12:00:00.000Z");
  });
});

describe("parseStringArrayParam", () => {
  it("parses a comma-separated string", () => {
    expect(parseStringArrayParam(" a , b, ,c ,, d ")).toEqual(["a", "b", "c", "d"]);
  });

  it("parses an empty string as an empty array", () => {
    expect(parseStringArrayParam("")).toEqual([]);
  });

  it("parses a string without commas as a single-element array", () => {
    expect(parseStringArrayParam("single")).toEqual(["single"]);
  });

  it("parses an array of strings", () => {
    expect(parseStringArrayParam([" a ", "b", " ", "c"])).toEqual(["a", "b", "c"]);
  });

  it("parses an array with non-strings", () => {
    expect(parseStringArrayParam(["a", 1, null, "b"])).toEqual(["a", "b"]);
  });

  it("returns undefined for non-string, non-array", () => {
    expect(parseStringArrayParam(123)).toBeUndefined();
    expect(parseStringArrayParam(null)).toBeUndefined();
    expect(parseStringArrayParam(undefined)).toBeUndefined();
  });
});