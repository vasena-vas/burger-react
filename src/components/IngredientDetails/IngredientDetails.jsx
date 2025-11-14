import React from 'react';
import PropTypes from 'prop-types';
import Styles from './IngredientDetails.module.css';

const IngredientDetails = ({ ingredient }) => {
    if (!ingredient) return null;

    return (
        <div className={Styles.details}>
            <img
                src={ingredient.image_large}
                alt={ingredient.name}
                className={Styles.image}
            />
            <h3 className={`${Styles.name} text text_type_main-medium`}>
                {ingredient.name}
            </h3>
            <div className={Styles.nutrition}>
                <div className={Styles.nutritionItem}>
                    <span className={`${Styles.nutritionLabel} text text_type_main-default`}>
                        Калории,ккал
                    </span>
                    <span className={`${Styles.nutritionValue} text text_type_digits-default`}>
                        {ingredient.calories}
                    </span>
                </div>
                <div className={Styles.nutritionItem}>
                    <span className={`${Styles.nutritionLabel} text text_type_main-default`}>
                        Белки, г
                    </span>
                    <span className={`${Styles.nutritionValue} text text_type_digits-default`}>
                        {ingredient.proteins}
                    </span>
                </div>
                <div className={Styles.nutritionItem}>
                    <span className={`${Styles.nutritionLabel} text text_type_main-default`}>
                        Жиры, г
                    </span>
                    <span className={`${Styles.nutritionValue} text text_type_digits-default`}>
                        {ingredient.fat}
                    </span>
                </div>
                <div className={Styles.nutritionItem}>
                    <span className={`${Styles.nutritionLabel} text text_type_main-default`}>
                        Углеводы, г
                    </span>
                    <span className={`${Styles.nutritionValue} text text_type_digits-default`}>
                        {ingredient.carbohydrates}
                    </span>
                </div>
            </div>
        </div>
    );
};

IngredientDetails.propTypes = {
    ingredient: PropTypes.shape({
        _id: PropTypes.string.isRequired,
        name: PropTypes.string.isRequired,
        type: PropTypes.string.isRequired,
        proteins: PropTypes.number.isRequired,
        fat: PropTypes.number.isRequired,
        carbohydrates: PropTypes.number.isRequired,
        calories: PropTypes.number.isRequired,
        price: PropTypes.number.isRequired,
        image: PropTypes.string.isRequired,
        image_large: PropTypes.string.isRequired,
        image_mobile: PropTypes.string.isRequired,
    })
};

export default IngredientDetails;
