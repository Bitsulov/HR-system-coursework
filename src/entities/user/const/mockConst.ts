import { createUser } from "../model/createUser";

export const principalUserMock = createUser({
	id: 1,
	name: "",
	password: "",
	secondName: "",
	surname: "",
	position: "",
	text: "",
	role: "кандидат"
});

export const userMock = createUser({
	id: 2,
	name: "Алексей",
	password: "423535252435432",
	secondName: "Игоревич",
	surname: "Петров",
	position: "Ведущий инженер",
	text: "Опыт работы более 10 лет в IT-проектах.",
	role: "наставник"
});

export const mentorsMock = [
	createUser({
		id: 2,
		name: "Алексей",
		secondName: "Игоревич",
		surname: "Петров",
		position: "Ведущий инженер",
		text: "Опыт работы более 10 лет в IT-проектах.",
		password: "pass1",
		role: "наставник"
	}),
	createUser({
		id: 3,
		name: "Марина",
		secondName: "Сергеевна",
		surname: "Кузнецова",
		position: "Старший аналитик",
		text: "Специализируется на бизнес-анализе и управлении командой.",
		password: "pass2",
		role: "наставник"
	}),
	createUser({
		id: 4,
		name: "Дмитрий",
		secondName: "Владимирович",
		surname: "Смирнов",
		position: "Технический специалист",
		text: "Участвовал в крупных внедрениях CRM-систем.",
		password: "pass3",
		role: "наставник"
	}),
	createUser({
		id: 5,
		name: "Екатерина",
		secondName: "Александровна",
		surname: "Васильева",
		position: "Проектный менеджер",
		text: "Опыт управления международными проектами.",
		password: "pass4",
		role: "наставник"
	}),
	createUser({
		id: 6,
		name: "Сергей",
		secondName: "Николаевич",
		surname: "Иванов",
		position: "Младший инженер",
		text: "Специализируется на поддержке серверной инфраструктуры.",
		password: "pass5",
		role: "наставник"
	}),
	createUser({
		id: 7,
		name: "Анна",
		secondName: "Павловна",
		surname: "Федорова",
		position: "HR-специалист",
		text: "Занимается подбором и адаптацией сотрудников.",
		password: "pass6",
		role: "наставник"
	}),
	createUser({
		id: 8,
		name: "Игорь",
		secondName: "Викторович",
		surname: "Климов",
		position: "Системный архитектор",
		text: "Разрабатывает архитектуру приложений и систем.",
		password: "pass7",
		role: "наставник"
	}),
	createUser({
		id: 9,
		name: "Ольга",
		secondName: "Юрьевна",
		surname: "Соколова",
		position: "QA-инженер",
		text: "Проводит тестирование веб и мобильных приложений.",
		password: "pass8",
		role: "наставник"
	}),
	createUser({
		id: 10,
		name: "Максим",
		secondName: "Анатольевич",
		surname: "Громов",
		position: "Frontend-разработчик",
		text: "Создает интерфейсы для веб-приложений.",
		password: "pass9",
		role: "наставник"
	}),
	createUser({
		id: 11,
		name: "Юлия",
		secondName: "Владимировна",
		surname: "Лебедева",
		position: "Backend-разработчик",
		text: "Разрабатывает серверную часть приложений.",
		password: "pass10",
		role: "наставник"
	}),
	createUser({
		id: 12,
		name: "Алексей",
		secondName: "Игоревич",
		surname: "Петров",
		password: "mentor123",
		position: "Старший инженер",
		text: "Опыт работы более 10 лет в области разработки ПО",
		role: "наставник"
	}),
	createUser({
		id: 13,
		name: "Марина",
		secondName: "Сергеевна",
		surname: "Иванова",
		password: "mentor456",
		position: "Менеджер проектов",
		text: "Координация команды и управление проектами",
		role: "наставник"
	}),
	createUser({
		id: 14,
		name: "Дмитрий",
		secondName: "Александрович",
		surname: "Сидоров",
		password: "mentor789",
		position: "Аналитик",
		text: "Анализ данных и оптимизация процессов",
		role: "наставник"
	}),
	createUser({
		id: 15,
		name: "Екатерина",
		secondName: "Владимировна",
		surname: "Кузнецова",
		password: "mentor101",
		position: "Разработчик",
		text: "Опыт в frontend и backend разработке",
		role: "наставник"
	}),
	createUser({
		id: 16,
		name: "Игорь",
		secondName: "Павлович",
		surname: "Смирнов",
		password: "mentor202",
		position: "Тестировщик",
		text: "Контроль качества и тестирование программного обеспечения",
		role: "наставник"
	}),
];

