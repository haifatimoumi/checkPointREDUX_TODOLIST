import { type } from "@testing-library/user-event/dist/type";
import { ADD_TASK } from "../js/constants/action-types";
import { DELETE_TASK } from "../js/constants/action-types";
export const add_task=(task)=>({
type:ADD_TASK,
payload:task
})
export const delete_task=(task)=>({
type:DELETE_TASK,
payload:task
})