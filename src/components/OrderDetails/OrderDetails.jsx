import React from 'react';
import { CheckMarkIcon } from '@ya.praktikum/react-developer-burger-ui-components';
import Styles from './OrderDetails.module.css';

const OrderDetails = () => {
    return (
        <div className={Styles.order}>
            <div className={Styles.number}>
                <span className="text text_type_digits-large">034536</span>
            </div>
            <p className="text text_type_main-medium">идентификатор заказа</p>
            <div className={Styles.icon}>
                <CheckMarkIcon type="primary" />
            </div>
            <p className="text text_type_main-default">
                Ваш заказ начали готовить
            </p>
            <p className="text text_type_main-default text_color_inactive">
                Дождитесь готовности на орбитальной станции
            </p>
        </div>
    );
};

export default OrderDetails;
