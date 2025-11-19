import { createUser } from "../model/createUser";
import type { UserType } from "../model/types";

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

export const wardsMock = [
		createUser({
		id: 11,
		name: "Максим",
		secondName: "Олегович",
		surname: "Поляков",
		password: "traineeMax1!",
		position: "Младший аналитик",
		text: "Проходит адаптацию в отделе аналитики, выполняет базовые задачи по отчётам.",
		role: "кандидат"
	}),

	createUser({
		id: 2,
		name: "Елизавета",
		secondName: "Сергеевна",
		surname: "Горюнова",
		password: "traineeLiza22!",
		position: "Помощник маркетолога",
		text: "Изучает инструменты продвижения и помогает в создании рекламных материалов.",
		role: "кандидат"
	}),

	createUser({
		id: 3,
		name: "Игорь",
		secondName: "Владимирович",
		surname: "Семёнов",
		password: "igorTrainee33!",
		position: "Junior разработчик",
		text: "Работает над небольшими задачами в команде разработки, проходит онбординг.",
		role: "кандидат"
	}),

	createUser({
		id: 4,
		name: "Анастасия",
		secondName: "Игоревна",
		surname: "Решетникова",
		password: "nastyaR44!",
		position: "Офис-менеджер стажёр",
		text: "Участвует в организации внутренних процессов и документации.",
		role: "кандидат"
	}),

	createUser({
		id: 5,
		name: "Кирилл",
		secondName: "Дмитриевич",
		surname: "Лосев",
		password: "klosev55!",
		position: "Ассистент HR",
		text: "Помогает в обработке резюме и координации собеседований.",
		role: "кандидат"
	}),

	createUser({
		id: 6,
		name: "Валерия",
		secondName: "Павловна",
		surname: "Коваль",
		password: "valeria66!",
		position: "Стажёр отдела продаж",
		text: "Изучает CRM и участвует в обработке входящих заявок.",
		role: "кандидат"
	}),

	createUser({
		id: 7,
		name: "Георгий",
		secondName: "Алексеевич",
		surname: "Троянов",
		password: "georgeT77!",
		position: "Техподдержка стажёр",
		text: "Решает простые технические вопросы сотрудников.",
		role: "кандидат"
	}),

	createUser({
		id: 8,
		name: "Марина",
		secondName: "Ильинична",
		surname: "Шубина",
		password: "marina88!",
		position: "Junior бухгалтер",
		text: "Помогает в обработке первичной бухгалтерской документации.",
		role: "кандидат"
	}),

	createUser({
		id: 9,
		name: "Олег",
		secondName: "Романович",
		surname: "Гринёв",
		password: "oleg99!",
		position: "Тестировщик стажёр",
		text: "Проходит обучение по тестированию и выполняет простые проверки.",
		role: "кандидат"
	}),

	createUser({
		id: 10,
		name: "Дарья",
		secondName: "Андреевна",
		surname: "Федорова",
		password: "daria110!",
		position: "Менеджер по работе с клиентами (стажёр)",
		text: "Учится работать с обращениями клиентов, отвечает на простые вопросы.",
		role: "кандидат"
	})
];

export const candidatesMock = [
		createUser({
			id: 1,
			name: "Алёна",
			secondName: "Михайловна",
			surname: "Соловьёва",
			password: "alenaHR1!",
			position: "Junior HR-специалист",
			text: "Проходит обучение по подбору персонала и помогает в первичном отборе резюме.",
			role: "кандидат"
		}),

		createUser({
			id: 2,
			name: "Вадим",
			secondName: "Петрович",
			surname: "Корниенко",
			password: "vadimHR22!",
			position: "Ассистент рекрутера",
			text: "Участвует в обзвоне кандидатов и назначении собеседований.",
			role: "кандидат"
		}),

		createUser({
			id: 3,
			name: "Татьяна",
			secondName: "Сергеевна",
			surname: "Белова",
			password: "tanyaHR33!",
			position: "Кадровый помощник",
			text: "Изучает процессы кадрового делопроизводства и помогает с подготовкой документов.",
			role: "кандидат"
		}),

		createUser({
			id: 4,
			name: "Роман",
			secondName: "Андреевич",
			surname: "Стариков",
			password: "romanHR44!",
			position: "HR аналитик (стажёр)",
			text: "Собирает данные по вакансиям и оценивает эффективность воронки найма.",
			role: "кандидат"
		}),

		createUser({
			id: 5,
			name: "Ирина",
			secondName: "Ильинична",
			surname: "Парфёнова",
			password: "irinaHR55!",
			position: "Специалист по адаптации (стажёр)",
			text: "Помогает новичкам проходить онбординг, собирает обратную связь.",
			role: "кандидат"
		}),

		createUser({
			id: 6,
			name: "Даниил",
			secondName: "Григорьевич",
			surname: "Козырев",
			password: "danikHR66!",
			position: "Помощник HR-менеджера",
			text: "Ведёт базу кандидатов и помогает координировать внутренние процессы.",
			role: "кандидат"
		}),

		createUser({
			id: 7,
			name: "София",
			secondName: "Викторовна",
			surname: "Агапова",
			password: "sofiaHR77!",
			position: "Исследователь HR-процессов",
			text: "Изучает корпоративную культуру и помогает HR в подготовке отчётов.",
			role: "кандидат"
		}),

		createUser({
			id: 8,
			name: "Михаил",
			secondName: "Олегович",
			surname: "Гущин",
			password: "mishaHR88!",
			position: "Junior Talent Sourcer",
			text: "Учится поиску специалистов в профессиональных сетях и базах резюме.",
			role: "кандидат"
		}),

		createUser({
			id: 9,
			name: "Вероника",
			secondName: "Павловна",
			surname: "Шаповал",
			password: "veronikaHR99!",
			position: "Стажёр отдела внутренних коммуникаций",
			text: "Помогает HR в подготовке рассылок, новостей и внутренних объявлений.",
			role: "кандидат"
		}),

		createUser({
			id: 10,
			name: "Степан",
			secondName: "Евгеньевич",
			surname: "Грачёв",
			password: "stepanHR110!",
			position: "HR-координатор (стажёр)",
			text: "Поддерживает организацию собеседований и помогает с администрированием HR-систем.",
			role: "кандидат"
		})
];
