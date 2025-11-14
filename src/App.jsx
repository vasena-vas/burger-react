import React, { useState, useEffect } from 'react';
import AppHeader from './components/AppHeader/AppHeader';
import BurgerIngredients from './components/BurgerIngredients/BurgerIngredients';
import BurgerConstructor from './components/BurgerConstructor/BurgerConstructor';
import Styles from './App.module.css';
import { mockIngredients } from './data';

// URL вашего Laravel API
const API_URL = 'http://localhost:8000/api';

const App = () => {
    const [ingredients, setIngredients] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchIngredients = async () => {
            try {
                setLoading(true);

                const response = await fetch(`${API_URL}/ingredients`);

                if (!response.ok) {
                    throw new Error(`HTTP error! status: ${response.status}`);
                }

                const data = await response.json();

                if (data.success) {
                    setIngredients(data.data);
                } else {
                    throw new Error('Failed to fetch ingredients');
                }

            } catch (err) {
                console.error('API error, using mock data:', err);
                setIngredients(mockIngredients);
                setError('Используем демо-данные (Laravel API недоступно)');
            } finally {
                setLoading(false);
            }
        };

        fetchIngredients();
    }, []);

    if (loading) {
        return (
            <div className={Styles.app}>
                <AppHeader />
                <main className={Styles.main}>
                    <div className="text text_type_main-medium">Загрузка...</div>
                </main>
            </div>
        );
    }

    return (
        <div className={Styles.app}>
            <AppHeader />
            {error && (
                <div style={{
                    background: '#ffcccc',
                    padding: '10px',
                    textAlign: 'center',
                    color: '#d8000c'
                }}>
                    {error}
                </div>
            )}
            <main className={Styles.main}>
                <BurgerIngredients ing={ingredients} />
                <BurgerConstructor />
            </main>
        </div>
    );
};

export default App;
