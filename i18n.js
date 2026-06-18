// Internationalization (i18n) - Multi-language support
const translations = {
    es: {
        'logo.subtitle': 'IT LOAN HUB',
        'logo.title': 'DEVICE ASSEMBLY',
        'user.role': 'Admin',
        'user.name': 'Sarah Chen',
        'sidebar.dashboard': 'Panel',
        'sidebar.devices': 'Dispositivos',
        'sidebar.history': 'Historial',
        'sidebar.help': 'Ayuda',
        'stats.active': 'Préstamos Activos:',
        'stats.total': 'Total Periféricos:',
        'stats.pending': 'Devoluciones Pendientes:',
        'stats.borrowers': 'Prestatarios:',
        'table.title': 'Préstamos Activos Actuales',
        'table.item': 'DISPOSITIVO',
        'table.borrowed': 'PRESTADO A',
        'table.date': 'FECHA PRÉSTAMO',
        'table.return': 'DEVOLUCIÓN ESPERADA',
        'table.status': 'ESTADO',
        'table.actions': 'ACCIONES',
        'table.history': 'Historial',
        'table.showing': 'Mostrando',
        'table.of': 'de',
        'form.title': 'Registrar Nuevo Préstamo',
        'form.peripheral': 'Seleccionar Dispositivo',
        'form.select.device': '-- Seleccionar Dispositivo --',
        'form.borrower': 'Buscar Empleado',
        'form.borrower.placeholder': 'Buscar: Empleados...',
        'form.returndate': 'Fecha de Devolución Esperada',
        'form.returntime': 'Tiempo de Préstamo (horas)',
        'form.submit': 'REGISTRAR PRÉSTAMO',
        'alert.title': 'Dispositivos Pendientes de Devolución',
        'alert.lastuser': 'Último usuario:',
        'alert.overdue': 'Vencido',
        'alert.remaining': 'horas restantes',
        'modal.history': 'Historial de Préstamos',
        'status.active': 'Activo',
        'status.overdue': 'Vencido',
        'status.returned': 'Devuelto',
        'action.return': 'Marcar como Devuelto',
        'help.title': 'Cómo Usar Esta Aplicación',
        'help.register.title': 'Registrar un Préstamo',
        'help.register.step1': 'Seleccione el tipo de dispositivo',
        'help.register.step2': 'Escriba el nombre y seleccione de la lista',
        'help.register.step3': 'Establezca la fecha de devolución',
        'help.register.step4': 'Ajuste el tiempo en horas si es necesario',
        'help.register.step5': 'Haga clic en "REGISTRAR PRÉSTAMO"',
        'help.return.title': 'Devolver un Dispositivo',
        'help.return.step1': 'Encuentre el dispositivo en la tabla',
        'help.return.step2': 'Haga clic en "Marcar como Devuelto"',
        'help.return.step3': 'El estado cambiará a "Devuelto"',
        'help.alerts.title': 'Sistema de Alertas',
        'help.alerts.overdue': 'Indicador rojo: Dispositivo vencido',
        'help.alerts.pending': 'Indicador amarillo: Tiempo agotándose',
        'help.alerts.lastuser': 'Muestra el último usuario',
        'help.data.title': 'Persistencia de Datos',
        'help.data.desc': 'Los datos se guardan automáticamente en su navegador.',
        'help.languages.title': 'Idiomas Soportados',
        'help.empty': 'No hay préstamos activos',
        'help.empty.history': 'No hay historial de devoluciones',
        'msg.complete': 'Por favor complete todos los campos',
        'msg.success': 'Préstamo registrado exitosamente'
    },
    en: {
        'logo.subtitle': 'IT LOAN HUB',
        'logo.title': 'DEVICE ASSEMBLY',
        'user.role': 'Admin',
        'user.name': 'Sarah Chen',
        'sidebar.dashboard': 'Dashboard',
        'sidebar.devices': 'Devices',
        'sidebar.history': 'History',
        'sidebar.help': 'Help',
        'stats.active': 'Active Loans:',
        'stats.total': 'Total Peripherals:',
        'stats.pending': 'Pending Returns:',
        'stats.borrowers': 'Borrowers:',
        'table.title': 'Current Active Loans',
        'table.item': 'ITEM',
        'table.borrowed': 'BORROWED BY',
        'table.date': 'DATE LOANED',
        'table.return': 'EXPECTED RETURN',
        'table.status': 'STATUS',
        'table.actions': 'ACTIONS',
        'table.history': 'History',
        'table.showing': 'Showing',
        'table.of': 'of',
        'form.title': 'Log New Loan',
        'form.peripheral': 'Select Peripheral',
        'form.select.device': '-- Select Device --',
        'form.borrower': 'Search Borrower',
        'form.borrower.placeholder': 'Search: Employees...',
        'form.returndate': 'Expected Return Date',
        'form.returntime': 'Return Time (hours)',
        'form.submit': 'LOG LOAN',
        'alert.title': 'Pending Device Returns',
        'alert.lastuser': 'Last user:',
        'alert.overdue': 'Overdue',
        'alert.remaining': 'hours remaining',
        'modal.history': 'Loan History',
        'status.active': 'Active',
        'status.overdue': 'Overdue',
        'status.returned': 'Returned',
        'action.return': 'Mark as Returned',
        'help.title': 'How to Use This Application',
        'help.register.title': 'Register a Loan',
        'help.register.step1': 'Select the device type from the dropdown',
        'help.register.step2': 'Type the employee name and select from suggestions',
        'help.register.step3': 'Set the expected return date',
        'help.register.step4': 'Adjust the return time in hours if needed',
        'help.register.step5': 'Click "LOG LOAN" to save',
        'help.return.title': 'Return a Device',
        'help.return.step1': 'Find the device in the Active Loans table',
        'help.return.step2': 'Click "Mark as Returned" button',
        'help.return.step3': 'The device status changes to "Returned"',
        'help.alerts.title': 'Alerts System',
        'help.alerts.overdue': 'Red indicator: Device is overdue',
        'help.alerts.pending': 'Yellow indicator: Return time running out',
        'help.alerts.lastuser': 'Shows last user of each pending device',
        'help.data.title': 'Data Persistence',
        'help.data.desc': 'All data is automatically saved in your browser.',
        'help.languages.title': 'Supported Languages',
        'help.empty': 'No active loans',
        'help.empty.history': 'No return history',
        'msg.complete': 'Please complete all fields',
        'msg.success': 'Loan registered successfully'
    },
    pt: {
        'logo.subtitle': 'IT LOAN HUB',
        'logo.title': 'DEVICE ASSEMBLY',
        'user.role': 'Admin',
        'user.name': 'Sarah Chen',
        'sidebar.dashboard': 'Painel',
        'sidebar.devices': 'Dispositivos',
        'sidebar.history': 'Histórico',
        'sidebar.help': 'Ajuda',
        'stats.active': 'Empréstimos Ativos:',
        'stats.total': 'Total Periféricos:',
        'stats.pending': 'Devoluções Pendentes:',
        'stats.borrowers': 'Mutuários:',
        'table.title': 'Empréstimos Ativos Atuais',
        'table.item': 'DISPOSITIVO',
        'table.borrowed': 'EMPRESTADO PARA',
        'table.date': 'DATA EMPRÉSTIMO',
        'table.return': 'DEVOLUÇÃO ESPERADA',
        'table.status': 'ESTADO',
        'table.actions': 'AÇÕES',
        'table.history': 'Histórico',
        'table.showing': 'Mostrando',
        'table.of': 'de',
        'form.title': 'Registrar Novo Empréstimo',
        'form.peripheral': 'Selecionar Dispositivo',
        'form.select.device': '-- Selecionar Dispositivo --',
        'form.borrower': 'Buscar Funcionário',
        'form.borrower.placeholder': 'Buscar: Funcionários...',
        'form.returndate': 'Data de Devolução Esperada',
        'form.returntime': 'Tempo de Empréstimo (horas)',
        'form.submit': 'REGISTRAR EMPRÉSTIMO',
        'alert.title': 'Dispositivos Pendentes de Devolução',
        'alert.lastuser': 'Último usuário:',
        'alert.overdue': 'Atrasado',
        'alert.remaining': 'horas restantes',
        'modal.history': 'Histórico de Empréstimos',
        'status.active': 'Ativo',
        'status.overdue': 'Atrasado',
        'status.returned': 'Devolvido',
        'action.return': 'Marcar como Devolvido',
        'help.title': 'Como Usar Esta Aplicação',
        'help.register.title': 'Registrar um Empréstimo',
        'help.register.step1': 'Selecione o tipo de dispositivo',
        'help.register.step2': 'Digite o nome e selecione da lista',
        'help.register.step3': 'Defina a data de devolução',
        'help.register.step4': 'Ajuste o tempo em horas se necessário',
        'help.register.step5': 'Clique em "REGISTRAR EMPRÉSTIMO"',
        'help.return.title': 'Devolver um Dispositivo',
        'help.return.step1': 'Encontre o dispositivo na tabela',
        'help.return.step2': 'Clique em "Marcar como Devolvido"',
        'help.return.step3': 'O estado mudará para "Devolvido"',
        'help.alerts.title': 'Sistema de Alertas',
        'help.alerts.overdue': 'Indicador vermelho: Dispositivo atrasado',
        'help.alerts.pending': 'Indicador amarelo: Tempo esgotando',
        'help.alerts.lastuser': 'Mostra o último usuário',
        'help.data.title': 'Persistência de Dados',
        'help.data.desc': 'Todos os dados são salvos automaticamente no navegador.',
        'help.languages.title': 'Idiomas Suportados',
        'help.empty': 'Nenhum empréstimo ativo',
        'help.empty.history': 'Nenhum histórico de devoluções',
        'msg.complete': 'Por favor, preencha todos os campos',
        'msg.success': 'Empréstimo registrado com sucesso'
    },
    fr: {
        'logo.subtitle': 'IT LOAN HUB',
        'logo.title': 'DEVICE ASSEMBLY',
        'user.role': 'Admin',
        'user.name': 'Sarah Chen',
        'sidebar.dashboard': 'Tableau de bord',
        'sidebar.devices': 'Appareils',
        'sidebar.history': 'Historique',
        'sidebar.help': 'Aide',
        'stats.active': 'Prêts Actifs:',
        'stats.total': 'Total Périphériques:',
        'stats.pending': 'Retours En Attente:',
        'stats.borrowers': 'Emprunteurs:',
        'table.title': 'Prêts Actifs Actuels',
        'table.item': 'APPAREIL',
        'table.borrowed': 'PRÊTÉ À',
        'table.date': 'DATE DU PRÊT',
        'table.return': 'RETOUR ATTENDU',
        'table.status': 'STATUT',
        'table.actions': 'ACTIONS',
        'table.history': 'Historique',
        'table.showing': 'Affichage',
        'table.of': 'sur',
        'form.title': 'Enregistrer un Nouveau Prêt',
        'form.peripheral': 'Sélectionner Périphérique',
        'form.select.device': '-- Sélectionner Appareil --',
        'form.borrower': 'Rechercher Emprunteur',
        'form.borrower.placeholder': 'Rechercher: Employés...',
        'form.returndate': 'Date de Retour Attendue',
        'form.returntime': 'Durée du Prêt (heures)',
        'form.submit': 'ENREGISTRER LE PRÊT',
        'alert.title': 'Appareils en Attente de Retour',
        'alert.lastuser': 'Dernier utilisateur:',
        'alert.overdue': 'En retard',
        'alert.remaining': 'heures restantes',
        'modal.history': 'Historique des Prêts',
        'status.active': 'Actif',
        'status.overdue': 'En retard',
        'status.returned': 'Retourné',
        'action.return': 'Marquer comme Retourné',
        'help.title': 'Comment Utiliser Cette Application',
        'help.register.title': 'Enregistrer un Prêt',
        'help.register.step1': 'Sélectionnez le type d\'appareil',
        'help.register.step2': 'Tapez le nom et sélectionnez dans la liste',
        'help.register.step3': 'Définissez la date de retour',
        'help.register.step4': 'Ajustez la durée en heures si nécessaire',
        'help.register.step5': 'Cliquez sur "ENREGISTRER LE PRÊT"',
        'help.return.title': 'Retourner un Appareil',
        'help.return.step1': 'Trouvez l\'appareil dans le tableau',
        'help.return.step2': 'Cliquez sur "Marquer comme Retourné"',
        'help.return.step3': 'Le statut change en "Retourné"',
        'help.alerts.title': 'Système d\'Alertes',
        'help.alerts.overdue': 'Indicateur rouge: Appareil en retard',
        'help.alerts.pending': 'Indicateur jaune: Temps qui s\'épuise',
        'help.alerts.lastuser': 'Affiche le dernier utilisateur',
        'help.data.title': 'Persistance des Données',
        'help.data.desc': 'Toutes les données sont sauvegardées automatiquement.',
        'help.languages.title': 'Langues Supportées',
        'help.empty': 'Aucun prêt actif',
        'help.empty.history': 'Aucun historique de retour',
        'msg.complete': 'Veuillez compléter tous les champs',
        'msg.success': 'Prêt enregistré avec succès'
    }
};

let currentLang = localStorage.getItem('language') || 'es';

// Get translation
function t(key) {
    return translations[currentLang][key] || translations['en'][key] || key;
}

// Apply translations to all elements
function applyTranslations() {
    document.querySelectorAll('[data-i18n]').forEach(el => {
        const key = el.getAttribute('data-i18n');
        if (translations[currentLang][key]) {
            el.textContent = translations[currentLang][key];
        }
    });

    document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
        const key = el.getAttribute('data-i18n-placeholder');
        if (translations[currentLang][key]) {
            el.placeholder = translations[currentLang][key];
        }
    });

    document.querySelectorAll('[data-i18n-title]').forEach(el => {
        const key = el.getAttribute('data-i18n-title');
        if (translations[currentLang][key]) {
            el.title = translations[currentLang][key];
        }
    });
}

// Change language
function changeLanguage(lang) {
    currentLang = lang;
    localStorage.setItem('language', lang);
    document.documentElement.lang = lang;
    applyTranslations();
    if (typeof updateStats === 'function') updateStats();
    if (typeof renderLoansTable === 'function') renderLoansTable();
    if (typeof checkPendingReturns === 'function') checkPendingReturns();
}

// Initialize language
document.addEventListener('DOMContentLoaded', () => {
    const langSelect = document.getElementById('langSelect');
    if (langSelect) {
        langSelect.value = currentLang;
        langSelect.addEventListener('change', (e) => {
            changeLanguage(e.target.value);
        });
    }
    applyTranslations();
});
