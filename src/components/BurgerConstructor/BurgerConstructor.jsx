import React, { useState } from 'react';
import { ConstructorElement, Button, CurrencyIcon, DragIcon } from "@ya.praktikum/react-developer-burger-ui-components";
import Styles from './burgerConstructor.module.css';
import Modal from '../Modal/Modal.jsx';
import OrderDetails from '../OrderDetails/OrderDetails.jsx';

const BurgerConstructor = () => {
    const [isOrderModalOpen, setIsOrderModalOpen] = useState(false);

    const handleOrderClick = () => {
        setIsOrderModalOpen(true);
    };

    const handleCloseModal = () => {
        setIsOrderModalOpen(false);
    };

    return (
        <>
            <section className={Styles.section}>
                <h2 className="text text_type_main-medium">Конструктор</h2>
                <div className={Styles.container}>
                    <div className={Styles.item}>
                        <ConstructorElement
                            type="top"
                            isLocked={true}
                            text="Краторная булка N-200i"
                            price="1255"
                            thumbnail="https://code.s3.yandex.net/react/code/bun-02.png"
                        />
                    </div>
                    <div className={Styles.burgerMain}>
                        <div className={Styles.scroll}>
                            <div className={Styles.item}>
                                <DragIcon type="primary" />
                                <ConstructorElement
                                    text="Соус Spicy-X"
                                    price="90"
                                    thumbnail="https://code.s3.yandex.net/react/code/sauce-02.png"
                                />
                            </div>
                            <div className={Styles.item}>
                                <DragIcon type="primary" />
                                <ConstructorElement
                                    text="Биокотлета из марсианской Магнолии"
                                    price="424"
                                    thumbnail="https://code.s3.yandex.net/react/code/meat-01.png"
                                />
                            </div>
                            <div className={Styles.item}>
                                <DragIcon type="primary" />
                                <ConstructorElement
                                    text="Мини-салат Экзо-Плантаго"
                                    price="4400"
                                    thumbnail="https://code.s3.yandex.net/react/code/salad.png"
                                />
                            </div>
                        </div>
                    </div>
                    <div className={Styles.item}>
                        <ConstructorElement
                            type="bottom"
                            isLocked={true}
                            text="Краторная булка N-200i"
                            price="1255"
                            thumbnail="https://code.s3.yandex.net/react/code/bun-02.png"
                        />
                    </div>
                    <div className={Styles.amount}>
                        <div className={Styles.price}>
                            <span className="text text_type_digits-medium">6169</span>
                            <CurrencyIcon type="primary" />
                        </div>
                        <Button
                            htmlType="button"
                            type="primary"
                            size="large"
                            onClick={handleOrderClick}
                        >
                            Оформить заказ
                        </Button>
                    </div>
                </div>
            </section>

            {isOrderModalOpen && (
                <Modal onClose={handleCloseModal}>
                    <OrderDetails />
                </Modal>
            )}
        </>
    );
};

export default BurgerConstructor;
