// this is where all the redux bs happens
import { createStore } from 'redux';

// making an array of objects for each cell in the grid
let cellsArray = [
    {cornerNotes : [], centerNotes : [], value : null, display : 'normal', cornerGrid : [], classes : 'cell'},
    {cornerNotes : [], centerNotes : [], value : null, display : 'normal', cornerGrid : [], classes : 'cell'},
    {cornerNotes : [], centerNotes : [], value : null, display : 'normal', cornerGrid : [], classes : 'cell'},
    {cornerNotes : [], centerNotes : [], value : null, display : 'normal', cornerGrid : [], classes : 'cell'},
    {cornerNotes : [], centerNotes : [], value : null, display : 'normal', cornerGrid : [], classes : 'cell'},
    {cornerNotes : [], centerNotes : [], value : null, display : 'normal', cornerGrid : [], classes : 'cell'},
    {cornerNotes : [], centerNotes : [], value : null, display : 'normal', cornerGrid : [], classes : 'cell'},
    {cornerNotes : [], centerNotes : [], value : null, display : 'normal', cornerGrid : [], classes : 'cell'},
    {cornerNotes : [], centerNotes : [], value : null, display : 'normal', cornerGrid : [], classes : 'cell'},
    {cornerNotes : [], centerNotes : [], value : null, display : 'normal', cornerGrid : [], classes : 'cell'},
    {cornerNotes : [], centerNotes : [], value : null, display : 'normal', cornerGrid : [], classes : 'cell'},
    {cornerNotes : [], centerNotes : [], value : null, display : 'normal', cornerGrid : [], classes : 'cell'},
    {cornerNotes : [], centerNotes : [], value : null, display : 'normal', cornerGrid : [], classes : 'cell'},
    {cornerNotes : [], centerNotes : [], value : null, display : 'normal', cornerGrid : [], classes : 'cell'},
    {cornerNotes : [], centerNotes : [], value : null, display : 'normal', cornerGrid : [], classes : 'cell'},
    {cornerNotes : [], centerNotes : [], value : null, display : 'normal', cornerGrid : [], classes : 'cell'},
    {cornerNotes : [], centerNotes : [], value : null, display : 'normal', cornerGrid : [], classes : 'cell'},
    {cornerNotes : [], centerNotes : [], value : null, display : 'normal', cornerGrid : [], classes : 'cell'},
    {cornerNotes : [], centerNotes : [], value : null, display : 'normal', cornerGrid : [], classes : 'cell'},
    {cornerNotes : [], centerNotes : [], value : null, display : 'normal', cornerGrid : [], classes : 'cell'},
    {cornerNotes : [], centerNotes : [], value : null, display : 'normal', cornerGrid : [], classes : 'cell'},
    {cornerNotes : [], centerNotes : [], value : null, display : 'normal', cornerGrid : [], classes : 'cell'},
    {cornerNotes : [], centerNotes : [], value : null, display : 'normal', cornerGrid : [], classes : 'cell'},
    {cornerNotes : [], centerNotes : [], value : null, display : 'normal', cornerGrid : [], classes : 'cell'},
    {cornerNotes : [], centerNotes : [], value : null, display : 'normal', cornerGrid : [], classes : 'cell'},
    {cornerNotes : [], centerNotes : [], value : null, display : 'normal', cornerGrid : [], classes : 'cell'},
    {cornerNotes : [], centerNotes : [], value : null, display : 'normal', cornerGrid : [], classes : 'cell'},
    {cornerNotes : [], centerNotes : [], value : null, display : 'normal', cornerGrid : [], classes : 'cell'},
    {cornerNotes : [], centerNotes : [], value : null, display : 'normal', cornerGrid : [], classes : 'cell'},
    {cornerNotes : [], centerNotes : [], value : null, display : 'normal', cornerGrid : [], classes : 'cell'},
    {cornerNotes : [], centerNotes : [], value : null, display : 'normal', cornerGrid : [], classes : 'cell'},
    {cornerNotes : [], centerNotes : [], value : null, display : 'normal', cornerGrid : [], classes : 'cell'},
    {cornerNotes : [], centerNotes : [], value : null, display : 'normal', cornerGrid : [], classes : 'cell'},
    {cornerNotes : [], centerNotes : [], value : null, display : 'normal', cornerGrid : [], classes : 'cell'},
    {cornerNotes : [], centerNotes : [], value : null, display : 'normal', cornerGrid : [], classes : 'cell'},
    {cornerNotes : [], centerNotes : [], value : null, display : 'normal', cornerGrid : [], classes : 'cell'},
    {cornerNotes : [], centerNotes : [], value : null, display : 'normal', cornerGrid : [], classes : 'cell'},
    {cornerNotes : [], centerNotes : [], value : null, display : 'normal', cornerGrid : [], classes : 'cell'},
    {cornerNotes : [], centerNotes : [], value : null, display : 'normal', cornerGrid : [], classes : 'cell'},
    {cornerNotes : [], centerNotes : [], value : null, display : 'normal', cornerGrid : [], classes : 'cell'},
    {cornerNotes : [], centerNotes : [], value : null, display : 'normal', cornerGrid : [], classes : 'cell'},
    {cornerNotes : [], centerNotes : [], value : null, display : 'normal', cornerGrid : [], classes : 'cell'},
    {cornerNotes : [], centerNotes : [], value : null, display : 'normal', cornerGrid : [], classes : 'cell'},
    {cornerNotes : [], centerNotes : [], value : null, display : 'normal', cornerGrid : [], classes : 'cell'},
    {cornerNotes : [], centerNotes : [], value : null, display : 'normal', cornerGrid : [], classes : 'cell'},
    {cornerNotes : [], centerNotes : [], value : null, display : 'normal', cornerGrid : [], classes : 'cell'},
    {cornerNotes : [], centerNotes : [], value : null, display : 'normal', cornerGrid : [], classes : 'cell'},
    {cornerNotes : [], centerNotes : [], value : null, display : 'normal', cornerGrid : [], classes : 'cell'},
    {cornerNotes : [], centerNotes : [], value : null, display : 'normal', cornerGrid : [], classes : 'cell'},
    {cornerNotes : [], centerNotes : [], value : null, display : 'normal', cornerGrid : [], classes : 'cell'},
    {cornerNotes : [], centerNotes : [], value : null, display : 'normal', cornerGrid : [], classes : 'cell'},
    {cornerNotes : [], centerNotes : [], value : null, display : 'normal', cornerGrid : [], classes : 'cell'},
    {cornerNotes : [], centerNotes : [], value : null, display : 'normal', cornerGrid : [], classes : 'cell'},
    {cornerNotes : [], centerNotes : [], value : null, display : 'normal', cornerGrid : [], classes : 'cell'},
    {cornerNotes : [], centerNotes : [], value : null, display : 'normal', cornerGrid : [], classes : 'cell'},
    {cornerNotes : [], centerNotes : [], value : null, display : 'normal', cornerGrid : [], classes : 'cell'},
    {cornerNotes : [], centerNotes : [], value : null, display : 'normal', cornerGrid : [], classes : 'cell'},
    {cornerNotes : [], centerNotes : [], value : null, display : 'normal', cornerGrid : [], classes : 'cell'},
    {cornerNotes : [], centerNotes : [], value : null, display : 'normal', cornerGrid : [], classes : 'cell'},
    {cornerNotes : [], centerNotes : [], value : null, display : 'normal', cornerGrid : [], classes : 'cell'},
    {cornerNotes : [], centerNotes : [], value : null, display : 'normal', cornerGrid : [], classes : 'cell'},
    {cornerNotes : [], centerNotes : [], value : null, display : 'normal', cornerGrid : [], classes : 'cell'},
    {cornerNotes : [], centerNotes : [], value : null, display : 'normal', cornerGrid : [], classes : 'cell'},
    {cornerNotes : [], centerNotes : [], value : null, display : 'normal', cornerGrid : [], classes : 'cell'},
    {cornerNotes : [], centerNotes : [], value : null, display : 'normal', cornerGrid : [], classes : 'cell'},
    {cornerNotes : [], centerNotes : [], value : null, display : 'normal', cornerGrid : [], classes : 'cell'},
    {cornerNotes : [], centerNotes : [], value : null, display : 'normal', cornerGrid : [], classes : 'cell'},
    {cornerNotes : [], centerNotes : [], value : null, display : 'normal', cornerGrid : [], classes : 'cell'},
    {cornerNotes : [], centerNotes : [], value : null, display : 'normal', cornerGrid : [], classes : 'cell'},
    {cornerNotes : [], centerNotes : [], value : null, display : 'normal', cornerGrid : [], classes : 'cell'},
    {cornerNotes : [], centerNotes : [], value : null, display : 'normal', cornerGrid : [], classes : 'cell'},
    {cornerNotes : [], centerNotes : [], value : null, display : 'normal', cornerGrid : [], classes : 'cell'},
    {cornerNotes : [], centerNotes : [], value : null, display : 'normal', cornerGrid : [], classes : 'cell'},
    {cornerNotes : [], centerNotes : [], value : null, display : 'normal', cornerGrid : [], classes : 'cell'},
    {cornerNotes : [], centerNotes : [], value : null, display : 'normal', cornerGrid : [], classes : 'cell'},
    {cornerNotes : [], centerNotes : [], value : null, display : 'normal', cornerGrid : [], classes : 'cell'},
    {cornerNotes : [], centerNotes : [], value : null, display : 'normal', cornerGrid : [], classes : 'cell'},
    {cornerNotes : [], centerNotes : [], value : null, display : 'normal', cornerGrid : [], classes : 'cell'},
    {cornerNotes : [], centerNotes : [], value : null, display : 'normal', cornerGrid : [], classes : 'cell'},
    {cornerNotes : [], centerNotes : [], value : null, display : 'normal', cornerGrid : [], classes : 'cell'},
    {cornerNotes : [], centerNotes : [], value : null, display : 'normal', cornerGrid : [], classes : 'cell'}
];

// the initial state of the app
let initialState = {
    started : false,
    fixedIndeces : [],
    digitType : 'normal',
    currentCellIndex : null,
    cellsArray : cellsArray,
    full : false
};

// define the reducer function
const reducerFn = (state=initialState, action) => {
    
    switch(action.type) {
        // selecting a new cell
        case 'UPDATE_CELL_INDEX':
            return {
                started : state.started,
                fixedIndeces : state.fixedIndeces,
                currentCellIndex : action.payload,
                digitType : state.digitType,
                cellsArray : state.cellsArray,
                full : state.cellsArray.every((cell) => cell.value !== null)
            };
        // changing the type of notation
        case 'CHANGE_TYPE':
            return {
                started : state.started,
                fixedIndeces : state.fixedIndeces,
                currentCellIndex : state.currentCellIndex,
                digitType : action.payload,
                cellsArray : state.cellsArray,
                full : state.cellsArray.every((cell) => cell.value !== null)
            };
        // updating the value of the cell
        case 'UPDATE_CELL_VALUE':
            return {
                started : state.started,
                fixedIndeces : state.fixedIndeces,
                currentCellIndex : state.currentCellIndex,
                digitType : state.digitType,
                cellsArray : state.cellsArray.slice(0, state.currentCellIndex).concat({cornerNotes : [], centerNotes : [], value : action.payload, display : 'normal', cornerGrid : [], classes : state.cellsArray[state.currentCellIndex].classes}).concat(state.cellsArray.slice(state.currentCellIndex+1,)),
                full : state.cellsArray.every((cell) => cell.value !== null)
            };
        // clearing the cell value
        case 'CLEAR_CELL_VALUE':
            return {
                started : state.started,
                fixedIndeces : state.fixedIndeces,
                currentCellIndex : state.currentCellIndex,
                digitType : state.digitType,
                cellsArray : state.cellsArray.slice(0, state.currentCellIndex).concat({cornerNotes : [], centerNotes : [], value : null, display : 'normal', cornerGrid : [], classes : state.cellsArray[state.currentCellIndex].classes}).concat(state.cellsArray.slice(state.currentCellIndex+1,)),
                full : state.cellsArray.every((cell) => cell.value !== null)
            };
        // updating the center notes array
        case 'UPDATE_CENTER_NOTES':
            return {
                started : state.started,
                fixedIndeces : state.fixedIndeces,
                currentCellIndex : state.currentCellIndex,
                digitType : state.digitType,
                cellsArray : state.cellsArray.slice(0, state.currentCellIndex).concat({centerNotes : action.payload, cornerNotes : [], value : null, display : 'center', cornerGrid : [], classes : state.cellsArray[state.currentCellIndex].classes}).concat(state.cellsArray.slice(state.currentCellIndex+1,)),
                full : state.cellsArray.every((cell) => cell.value !== null)
            };
        // updating the corner notes array
        case 'UPDATE_CORNER_NOTES':
            return {
                started : state.started,
                fixedIndeces : state.fixedIndeces,
                currentCellIndex : state.currentCellIndex,
                digitType : state.digitType,
                cellsArray : state.cellsArray.slice(0, state.currentCellIndex).concat({centerNotes : [], cornerNotes : action.payload, value : null, display : 'corner', cornerGrid : action.cornerGrid, classes : state.cellsArray[state.currentCellIndex].classes}).concat(state.cellsArray.slice(state.currentCellIndex+1,)),
                full : state.cellsArray.every((cell) => cell.value !== null)
            };
        // adding a fixed cell value
        case 'ADD_FIXED_CELL':
            return {
                started : state.started,
                fixedIndeces : state.fixedIndeces.indexOf(action.index) < 0 ? state.fixedIndeces.concat(action.index) : state.fixedIndeces,
                currentCellIndex : state.currentCellIndex,
                digitType : state.digitType,
                cellsArray : state.cellsArray,
                full : state.cellsArray.every((cell) => cell.value !== null)
            };
        // clearing a fixed cell value
        case 'CLEAR_FIXED_CELL':
            return {
                started : state.started,
                fixedIndeces : state.fixedIndeces.filter((item) => item !== action.index),
                currentCellIndex : state.currentCellIndex,
                digitType : state.digitType,
                cellsArray : state.cellsArray,
                full : state.cellsArray.every((cell) => cell.value !== null)
            };
        // starting the game
        case 'START_PUZZLE':
            return {
                started : true,
                fixedIndeces : state.fixedIndeces,
                currentCellIndex : null,
                digitType : state.digitType,
                cellsArray : state.cellsArray,
                full : state.cellsArray.every((cell) => cell.value !== null)
            };
        // removing a class from the classes list
        case 'REMOVE_CLASS':
            let newClasses = state.cellsArray[action.index].classes.split(' ').filter((item) => item !== action.name).join(' ');
            let newCell = state.cellsArray[action.index];
            newCell.classes = newClasses;
            return {
                started : state.started,
                fixedIndeces : state.fixedIndeces,
                currentCellIndex : state.currentCellIndex,
                digitType : state.digitType,
                cellsArray : state.cellsArray.slice(0, action.index).concat(newCell).concat(state.cellsArray.slice(action.index+1,)),
                full : state.cellsArray.every((cell) => cell.value !== null)
            };
        // adding a class to the classes list
        case 'ADD_CLASS':
            if (isNaN(state.currentCellIndex)) {
                alert('it is NaN');
                break;
            }

            let newString = state.cellsArray[action.index].classes.split(' ');
            newString = newString.concat([action.name]);
            newString = newString.join(' ');
            let updatedCell = state.cellsArray[action.index];
            updatedCell.classes = newString;
            return {
                started : state.started,
                fixedIndeces : state.fixedIndeces,
                currentCellIndex : state.currentCellIndex,
                digitType : state.digitType,
                cellsArray : state.cellsArray.slice(0, action.index).concat([updatedCell]).concat(state.cellsArray.slice(action.index+1,)),
                full : state.cellsArray.every((cell) => cell.value !== null)
            };
        // default
        default:
            return state;
    }
}

// define the store
const store = createStore(reducerFn);

// export the store
export default store;