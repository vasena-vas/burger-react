import React, { useState } from 'react';
import { Tab, Counter, CurrencyIcon } from "@ya.praktikum/react-developer-burger-ui-components";
import Styles from "./burgerIngredients.module.css";
import Modal from '../Modal/Modal.jsx';
import IngredientDetails from '../IngredientDetails/IngredientDetails.jsx';

const BurgerIngredients = ({ ing }) => {
    const [current, setCurrent] = useState('bun');
    const [selectedIngredient, setSelectedIngredient] = useState(null);
    const [isModalOpen, setIsModalOpen] = useState(false);

    const ingType = {
        bun: ing?.filter(item => item.type === 'bun') || [],
        sauce: ing?.filter(item => item.type === 'sauce') || [],
        main: ing?.filter(item => item.type === 'main') || []
    };

    const currentIng = ingType[current] || [];

    const handleIngredientClick = (ingredient) => {
        setSelectedIngredient(ingredient);
        setIsModalOpen(true);
    };

    const handleCloseModal = () => {
        setIsModalOpen(false);
        setSelectedIngredient(null);
    };

    return (
        <>
            <section className={Styles.section}>
                <div style={{ display: 'flex', marginBottom: '20px' }}>
                    <Tab value="bun" active={current === 'bun'} onClick={setCurrent}>
                        Булки
                    </Tab>
                    <Tab value="sauce" active={current === 'sauce'} onClick={setCurrent}>
                        Соусы
                    </Tab>
                    <Tab value="main" active={current === 'main'} onClick={setCurrent}>
                        Начинки
                    </Tab>
                </div>

                <div className={Styles.container}>
                    <h2 className="text text_type_main-medium">
                        {current === 'bun' && 'Булки'}
                        {current === 'sauce' && 'Соусы'}
                        {current === 'main' && 'Начинки'}
                    </h2>
                    <div className={Styles.ing_con}>
                        {currentIng.map(ingredient => (
                            <div
                                key={ingredient._id}
                                className={Styles.card}
                                onClick={() => handleIngredientClick(ingredient)}
                            >
                                <div>
                                    <Counter count={1} size="default"/>
                                </div>
                                <img src={ingredient.image} alt={ingredient.name} />
                                <div className={Styles.price}>
                                    <span className="text text_type_digits-default">
                                        {ingredient.price || 0}
                                    </span>
                                    <CurrencyIcon type="primary" />
                                </div>
                                <p className={`${Styles.title} text text_type_main-default`}>
                                    {ingredient.name}
                                </p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {isModalOpen && (
                <Modal title="Детали ингредиента" onClose={handleCloseModal}>
                    <IngredientDetails ingredient={selectedIngredient} />
                </Modal>
            )}
        </>
    );
};

export default BurgerIngredients;
