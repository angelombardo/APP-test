import React, { useState, useEffect } from 'react';
import { format } from 'date-fns';
import { it } from 'date-fns/locale';

const UniversityPlanner = () => {
    const [studies, setStudies] = useState([]);
    const [exams, setExams] = useState([]);
    const [currentWeek, setCurrentWeek] = useState(new Date());

    // Load data from localStorage
    useEffect(() => {
        const savedStudies = JSON.parse(localStorage.getItem('studies')) || [];
        const savedExams = JSON.parse(localStorage.getItem('exams')) || [];
        setStudies(savedStudies);
        setExams(savedExams);
    }, []);

    useEffect(() => {
        localStorage.setItem('studies', JSON.stringify(studies));
        localStorage.setItem('exams', JSON.stringify(exams));
    }, [studies, exams]);

    const addStudy = (subject) => {
        setStudies([...studies, { subject, date: new Date() }]);
    };

    const addExam = (subject, date) => {
        setExams([...exams, { subject, date }]);
    };

    const formatStudyDate = (date) => format(new Date(date), 'yyyy-MM-dd HH:mm:ss', { locale: it });

    return (
        <div>
            <h1>Pianificatore Universitario</h1>
            <div>
                <h2>Dashboard</h2>
                <h3>Attività di Studio</h3>
                <ul>
                    {studies.map((study, index) => (
                        <li key={index}>{study.subject} - {formatStudyDate(study.date)}</li>
                    ))}
                </ul>
                <button onClick={() => addStudy('Nuovo Corso')}>Aggiungi Studio</button>
            </div>
            <div>
                <h2>Calendario Settimanale</h2>
                {/* Weekly calendar visualization can be added here */}
            </div>
            <div>
                <h2>Gestore Esami</h2>
                <ul>
                    {exams.map((exam, index) => (
                        <li key={index}>{exam.subject} - {formatStudyDate(exam.date)}</li>
                    ))}
                </ul>
                <button onClick={() => addExam('Nuovo Esame', new Date())}>Aggiungi Esame</button>
            </div>
            <div>
                <h2>Registro di Studio</h2>
                <p>Dettagli sul tuo percorso di studio possono essere visualizzati qui.</p>
            </div>
        </div>
    );
};

export default UniversityPlanner;