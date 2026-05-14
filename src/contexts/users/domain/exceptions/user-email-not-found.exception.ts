export class UserEmailNotFoundException extends Error {
	constructor(email: string) {
		super(`User with email ${email} not found.`);
		this.name = "UserEmailNotFoundException";
	}
}