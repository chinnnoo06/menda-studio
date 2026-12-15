import crypto from "crypto";

export const generateToken = () => crypto.randomBytes(32).toString("hex");

export const hashToken = (token: string) => {
    return crypto
        .createHash("sha256")
        .update(token)
        .digest("hex");
};

export const generateUniqueToken = async (
    findTokenFn: (token: string) => Promise<unknown>
) => {
    let token: string
    let hashed: string
    let exists: boolean

    do {

        token = generateToken()
        hashed = hashToken(token)

        const user = await findTokenFn(hashed)

        exists = !!user

    } while (exists)

    return { token, hashed }
}
