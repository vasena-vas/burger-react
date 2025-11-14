import React from 'react';
import { BurgerIcon, ListIcon, Logo, ProfileIcon } from "@ya.praktikum/react-developer-burger-ui-components";
import Styles from "./appHeader.module.css";

const AppHeader = () => {
    return (
        <header>
            <div className={Styles.links}>
                <div className={Styles.link}>
                    <BurgerIcon type="primary" />
                    <a className="text text_type_main-default">Конструктор</a>
                </div>
                <div className={Styles.link}>
                    <ListIcon type="secondary" />
                    <a className="text text_type_main-default">Лента заказов</a>
                </div>
            </div>
            <div>
                <Logo />
            </div>
            <div className={Styles.link}>
                <ProfileIcon type="secondary" />
                <a className="text text_type_main-default">Личный кабинет</a>
            </div>
        </header>
    );
};

export default AppHeader;
