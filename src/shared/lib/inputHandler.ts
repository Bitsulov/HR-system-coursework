export function inputHandler(
	e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
	setValue: React.Dispatch<React.SetStateAction<string>>,
) {
	setValue(e.target.value);
}
