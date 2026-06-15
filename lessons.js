let lessonsData = [];
let documentsData = [];
let booksData = [];

async function loadLessons() {
    try {
        const response = await fetch('data/lessons.json');
        lessonsData = await response.json();
        console.log(lessonsData.length + ' lecons chargees');
        return lessonsData;
    } catch(error) {
        console.error('Erreur chargement lecons:', error);
        return [];
    }
}

async function loadQuiz() {
    try {
        const response = await fetch('data/quiz.json');
        return await response.json();
    } catch(error) {
        console.error('Erreur chargement quiz:', error);
        return [];
    }
}

documentsData = [
    { id: 1, category: "programme", title: "Programme officiel TIC 7eme RDC", file_path: "assets/pdfs/MEPST_Programmes Educatifs_7e SPTTIC.pdf" },
    { id: 2, category: "guide", title: "Guide de l'enseignant", file_path: "assets/pdfs/" },
    { id: 3, category: "admin", title: "Document administratif", file_path: "assets/pdfs/" }
];

booksData = [
    { id: 1, title: "Manuel TIC 7eme", author: "Ministere EPSP", pdf_path: "assets/pdfs/MEPST_Programmes Educatifs_7e SPTTIC.pdf" },
    { id: 2, title: "Guide pratique informatique", author: "UNESCO", pdf_path: "#" },
    { id: 3, title: "Exercices TIC", author: "DIPROMAD", pdf_path: "#" }
];