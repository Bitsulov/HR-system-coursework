export function formValidation(passwordValue: string, passwordAgainValue: string) {
	if(passwordValue !== passwordAgainValue) {
		return false;
	}
	return true;
}
