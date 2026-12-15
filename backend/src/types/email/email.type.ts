import Owner from "../../models/user/owner/Owner"
import OwnerToken from "../../models/user/owner/OwnerToken"

export type TEmailTokenData = {
    email: Owner['email'],
    fullName: Owner['fullName']
    token: OwnerToken['tokenHash']
}

export type TEmailRecipient = {
    email: Owner['email']
    fullName: Owner['fullName']
}
