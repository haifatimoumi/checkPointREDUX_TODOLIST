import {ADD_TASK} from '../constants/action-types';
import {DELETE_TASK} from '../constants/action-types';


const initialState=[];
function rootReducer(state=initialState,action){
    switch (action.type){
case ADD_TASK:
    return[...state,action.payload];
    case DELETE_TASK:
        return state.filter((_, index) => index !== action.payload);



    };
    return state;
   
}
export default rootReducer;