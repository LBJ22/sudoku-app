import './App.css';
import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
// font awesome stuff
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faXmark } from '@fortawesome/free-solid-svg-icons';

function App() {

  const dispatch = useDispatch();
  const currentCellIndex = useSelector((state) => state.currentCellIndex);
  const digitType = useSelector((state) => state.digitType);
  const cellsArray = useSelector((state) => state.cellsArray);
  const started = useSelector((state) => state.started);
  const fixedIndeces = useSelector((state) => state.fixedIndeces);
  const full = useSelector((state) => state.full);

  // FUNCTION FOR CHANGING WHICH CELL IS SELECTED
  const selectCell = (index) => {

    let flag;

    // remove selected from class list for the current selected cell
    if (currentCellIndex !== null) {
      dispatch({
        type : 'REMOVE_CLASS',
        index : currentCellIndex,
        name : 'selected'
      });
    }
    
    if (fixedIndeces.indexOf(index) >= 0) {
      // cannot edit a cell that is a fixed number
      dispatch({type : 'UPDATE_CELL_INDEX', payload : null});
    } else {
      flag = true;
      console.log(`current index is ${currentCellIndex} and will be changed to ${parseInt(index)}`);
      console.log(`the index provided to me is ${index} and is of type ${typeof(index)}`);
      // update the index of the current cell in the store
      dispatch({type : 'UPDATE_CELL_INDEX', payload : parseInt(index)});
    }

    if (flag) {
      // add the selected class to the classes array
      dispatch({
        type : 'ADD_CLASS',
        index : parseInt(index),
        name : 'selected'
      });
    }
    
  }

  // FUNCTION FOR ADDING A NUMBER TO A CELL - VIA THE BUTTONS ON THE SIDE
  const inputDigit = (digit) => {

    if (currentCellIndex !== null) {

      switch(digitType) {
        // normal case
        case 'normal':
          // remove center and corner from the classes array
          dispatch({
            type : 'REMOVE_CLASS',
            index : currentCellIndex,
            name : 'corner'
          });
          dispatch ({
            type : 'REMOVE_CLASS',
            index : currentCellIndex,
            name : 'center'
          });

          // update the cell value in the store
          dispatch({type : 'UPDATE_CELL_VALUE', payload : digit});

          if (!started) {
            // add fixed cell to the list if not started yet
            dispatch({type : 'ADD_FIXED_CELL', index : currentCellIndex});
          }

          break;
        // center case
        case 'center':
          // remove the corner class and add the center class
          dispatch({
            type : 'REMOVE_CLASS',
            index : currentCellIndex,
            name : 'corner'
          });
          dispatch({
            type : 'ADD_CLASS',
            index : currentCellIndex,
            name : 'center'
          });

          // make list of current notes for this cell
          let centerNotes = cellsArray[currentCellIndex].centerNotes;

          // add or remove the digit
          centerNotes.indexOf(digit) >= 0 ?
          centerNotes = centerNotes.filter((item) => item !== digit) :
          centerNotes.push(digit);

          // sort the array smallest to largest
          centerNotes.sort((a, b) => {
            if (a < b) {
              return -1;
            } else if (a > b) {
              return 1;
            } else {
              return 0;
            }
          });

          // update the center notes in the store
          dispatch({type : 'UPDATE_CENTER_NOTES', payload : centerNotes});
          break;
        // corner case
        case 'corner':
          // remove the center class and add the corner class
          dispatch({
            type : 'REMOVE_CLASS',
            index : currentCellIndex,
            name : 'center'
          });
          dispatch({
            type : 'ADD_CLASS',
            index : currentCellIndex,
            name : 'corner'
          });

          // make list of current notes for this cell
          let cornerNotes = cellsArray[currentCellIndex].cornerNotes;

          // add or remove the digit
          cornerNotes.indexOf(digit) >= 0 ?
          cornerNotes = cornerNotes.filter((item) => item !== digit) :
          cornerNotes.push(digit);

          // sort the array smallest to largest
          cornerNotes.sort((a, b) => {
            if (a < b) {
              return -1;
            } else if (a > b) {
              return 1;
            } else {
              return 0;
            }
          });

          // map each value to a p element
          let mappedGrid = cornerNotes.map(item => <p>{item}</p>);

          // update the notes in the store
          dispatch({type : 'UPDATE_CORNER_NOTES', payload : cornerNotes, cornerGrid : mappedGrid});
          break;

        default:
          break;
      }
    } else {
      alert('please select a cell first');
    }
  }

  // FUNCTION FOR CHANGING THE TYPE OF NOTATION
  const changeType = (type) => {

    // changing the type in the store
    switch(type) {
      case 'normal-btn':
        dispatch({type : 'CHANGE_TYPE', payload : 'normal'});
        break;
      case 'center-btn':
        dispatch({type : 'CHANGE_TYPE', payload : 'center'});
        break;
      case 'corner-btn':
        dispatch({type : 'CHANGE_TYPE', payload : 'corner'});
        break;
      default:
        break;
    }
  }

  // FUNCTION FOR CLEARING A NUMBER FROM A CELL
  const clearDigit = () => {

    if (currentCellIndex !== null) {

      // update the cell value in the background
      dispatch({type : 'CLEAR_CELL_VALUE'});

      if (!started) {
        dispatch({type : 'CLEAR_FIXED_CELL', index : currentCellIndex});
      }

    } else {
      alert('Please select a cell first');
    }
  }

  // FUNCTION FOR STARTING THE PUZZLE
  const startPuzzle = () => {

    // add fixed-number class to each fixed cell
    fixedIndeces.forEach(id => {
      dispatch({
        type : 'ADD_CLASS',
        index : id,
        name : 'fixed-number'
      });
      dispatch({
        type : 'REMOVE_CLASS',
        index : id,
        name : 'selected'
      });
    });
    // change started variable in the store
    dispatch({type : 'START_PUZZLE'});
  }

  // FUNCTION FOR CHECKING PUZZLE AT THE END
  const checkPuzzle = () => {

    const rowIndeces = [
      [0,1,2,9,10,11,18,19,20],
      [3,4,5,12,13,14,21,22,23],
      [6,7,8,15,16,17,24,25,26],
      [27,28,29,36,37,38,45,46,47],
      [30,31,32,39,40,41,48,49,50],
      [33,34,35,42,43,44,51,52,53],
      [54,55,56,63,64,65,72,73,74],
      [57,58,59,66,67,68,75,76,77],
      [60,61,62,69,70,71,78,79,80]
    ];

    const columnIndeces = [
      [0,3,6,27,30,33,54,57,60],
      [1,4,7,28,31,34,55,58,61],
      [2,5,8,29,32,35,56,59,62],
      [9,12,15,36,39,42,63,66,69],
      [10,13,16,37,40,43,64,67,70],
      [11,14,17,38,41,44,65,68,71],
      [18,21,24,45,48,51,72,75,78],
      [19,22,25,46,49,52,73,76,79],
      [20,23,26,47,50,53,74,77,80]
    ];

    // checking box logic
    for (let i = 0; i < 80; i += 9) {
      // refresh array
      let newBox = [];
      // search through the box values
      for (let j = i; j < i + 9; j++) {
        if (newBox.indexOf(cellsArray[j].value) >= 0) {
          // if value already seen - return false
          alert("Oops, looks like you've gone wrong somewhere");
          return false;
        } else {
          // otherwise - add value to array
          newBox.push(cellsArray[j].value);
        }
      }
    }

    // checking row logic
    for (let i = 0; i < rowIndeces.length; i++) {
      // refresh row array
      let newRow = [];
      // look through each row index
      for (let j = 0; j < rowIndeces[i].length; j++) {
        if (newRow.indexOf(cellsArray[rowIndeces[i][j]].value) >= 0) {
          // if value seen before - return false
          alert("Oops, looks like you've gone wrong somewhere");
          return false;
        } else {
          // otherwise - add value to array
          newRow.push(cellsArray[rowIndeces[i][j]]);
        }
      }
    }

    // checking column logic
    for (let i = 0; i < columnIndeces.length; i++) {
      // refresh column array
      let newCol = [];
      // look through each column index
      for (let j = 0; j < columnIndeces[i].length; j++) {
        if (newCol.indexOf(cellsArray[columnIndeces[i][j]].value) >= 0) {
          // if value seen before - return false
          alert("Oops, looks like you've gone wrong somewhere");
          return false;
        } else {
          // otherwise - add value to array
          newCol.push(cellsArray[columnIndeces[i][j]]);
        }
      }
    }

    // all checks complete - return true
    alert("Congratulations, you have completed the puzzle");
    return true;
  }

  return (
    // whole container for the application
    <div className="App">

      {/* attempt at handling keyboard press */}
      {/* {document.addEventListener('keydown', (event) => handleKeydown(event.key))} */}

      {/* div to take up space on left hand side */}
      <div className="start-check-section">
        <p>Start by filling in the fixed numbers. When you are ready to begin, click start</p>
        <button className="type-button" onClick={!started ? startPuzzle : null} style={{backgroundColor : started ? '#adb7c1' : '#4c87b3'}}>Start</button>
        <button className="type-button" onClick={full ? checkPuzzle : null} style={{backgroundColor : full ? '#4c87b3' : '#adb7c1'}} >Check</button>
      </div>

      {/* left hand side for the sudkou container */}
      <div className="sudoku-container">
        <div className="sudoku-grid">
          {/* top left box */}
          <div className="box">
            <div className={cellsArray[0].classes} id="0" onClick={() => selectCell(0)}>{cellsArray[0].display === 'normal' ? cellsArray[0].value : cellsArray[0].display === 'center' ? cellsArray[0].centerNotes.join('') : <div>{cellsArray[0].cornerGrid}</div>}</div>
            <div className={cellsArray[1].classes} id="1" onClick={() => selectCell(1)}>{cellsArray[1].display === 'normal' ? cellsArray[1].value : cellsArray[1].display === 'center' ? cellsArray[1].centerNotes.join('') : <div>{cellsArray[1].cornerGrid}</div>}</div>
            <div className={cellsArray[2].classes} id="2" onClick={() => selectCell(2)}>{cellsArray[2].display === 'normal' ? cellsArray[2].value : cellsArray[2].display === 'center' ? cellsArray[2].centerNotes.join('') : <div>{cellsArray[2].cornerGrid}</div>}</div>
            <div className={cellsArray[3].classes} id="3" onClick={() => selectCell(3)}>{cellsArray[3].display === 'normal' ? cellsArray[3].value : cellsArray[3].display === 'center' ? cellsArray[3].centerNotes.join('') : <div>{cellsArray[3].cornerGrid}</div>}</div>
            <div className={cellsArray[4].classes} id="4" onClick={() => selectCell(4)}>{cellsArray[4].display === 'normal' ? cellsArray[4].value : cellsArray[4].display === 'center' ? cellsArray[4].centerNotes.join('') : <div>{cellsArray[4].cornerGrid}</div>}</div>
            <div className={cellsArray[5].classes} id="5" onClick={() => selectCell(5)}>{cellsArray[5].display === 'normal' ? cellsArray[5].value : cellsArray[5].display === 'center' ? cellsArray[5].centerNotes.join('') : <div>{cellsArray[5].cornerGrid}</div>}</div>
            <div className={cellsArray[6].classes} id="6" onClick={() => selectCell(6)}>{cellsArray[6].display === 'normal' ? cellsArray[6].value : cellsArray[6].display === 'center' ? cellsArray[6].centerNotes.join('') : <div>{cellsArray[6].cornerGrid}</div>}</div>
            <div className={cellsArray[7].classes} id="7" onClick={() => selectCell(7)}>{cellsArray[7].display === 'normal' ? cellsArray[7].value : cellsArray[7].display === 'center' ? cellsArray[7].centerNotes.join('') : <div>{cellsArray[7].cornerGrid}</div>}</div>
            <div className={cellsArray[8].classes} id="8" onClick={() => selectCell(8)}>{cellsArray[8].display === 'normal' ? cellsArray[8].value : cellsArray[8].display === 'center' ? cellsArray[8].centerNotes.join('') : <div>{cellsArray[8].cornerGrid}</div>}</div>
          </div>
          {/* top middle box */}
          <div className="box">
            <div className={cellsArray[9].classes} id="9" onClick={() => selectCell(9)}>{cellsArray[9].display === 'normal' ? cellsArray[9].value : cellsArray[9].display === 'center' ? cellsArray[9].centerNotes.join('') : <div>{cellsArray[9].cornerGrid}</div>}</div>
            <div className={cellsArray[10].classes} id="10" onClick={() => selectCell(10)}>{cellsArray[10].display === 'normal' ? cellsArray[10].value : cellsArray[10].display === 'center' ? cellsArray[10].centerNotes.join('') : <div>{cellsArray[10].cornerGrid}</div>}</div>
            <div className={cellsArray[11].classes} id="11" onClick={() => selectCell(11)}>{cellsArray[11].display === 'normal' ? cellsArray[11].value : cellsArray[11].display === 'center' ? cellsArray[11].centerNotes.join('') : <div>{cellsArray[11].cornerGrid}</div>}</div>
            <div className={cellsArray[12].classes} id="12" onClick={() => selectCell(12)}>{cellsArray[12].display === 'normal' ? cellsArray[12].value : cellsArray[12].display === 'center' ? cellsArray[12].centerNotes.join('') : <div>{cellsArray[12].cornerGrid}</div>}</div>
            <div className={cellsArray[13].classes} id="13" onClick={() => selectCell(13)}>{cellsArray[13].display === 'normal' ? cellsArray[13].value : cellsArray[13].display === 'center' ? cellsArray[13].centerNotes.join('') : <div>{cellsArray[13].cornerGrid}</div>}</div>
            <div className={cellsArray[14].classes} id="14" onClick={() => selectCell(14)}>{cellsArray[14].display === 'normal' ? cellsArray[14].value : cellsArray[14].display === 'center' ? cellsArray[14].centerNotes.join('') : <div>{cellsArray[14].cornerGrid}</div>}</div>
            <div className={cellsArray[15].classes} id="15" onClick={() => selectCell(15)}>{cellsArray[15].display === 'normal' ? cellsArray[15].value : cellsArray[15].display === 'center' ? cellsArray[15].centerNotes.join('') : <div>{cellsArray[15].cornerGrid}</div>}</div>
            <div className={cellsArray[16].classes} id="16" onClick={() => selectCell(16)}>{cellsArray[16].display === 'normal' ? cellsArray[16].value : cellsArray[16].display === 'center' ? cellsArray[16].centerNotes.join('') : <div>{cellsArray[16].cornerGrid}</div>}</div>
            <div className={cellsArray[17].classes} id="17" onClick={() => selectCell(17)}>{cellsArray[17].display === 'normal' ? cellsArray[17].value : cellsArray[17].display === 'center' ? cellsArray[17].centerNotes.join('') : <div>{cellsArray[17].cornerGrid}</div>}</div>
          </div>
          {/* top right box */}
          <div className="box">
            <div className={cellsArray[18].classes} id="18" onClick={() => selectCell(18)}>{cellsArray[18].display === 'normal' ? cellsArray[18].value : cellsArray[18].display === 'center' ? cellsArray[18].centerNotes.join('') : <div>{cellsArray[18].cornerGrid}</div>}</div>
            <div className={cellsArray[19].classes} id="19" onClick={() => selectCell(19)}>{cellsArray[19].display === 'normal' ? cellsArray[19].value : cellsArray[19].display === 'center' ? cellsArray[19].centerNotes.join('') : <div>{cellsArray[19].cornerGrid}</div>}</div>
            <div className={cellsArray[20].classes} id="20" onClick={() => selectCell(20)}>{cellsArray[20].display === 'normal' ? cellsArray[20].value : cellsArray[20].display === 'center' ? cellsArray[20].centerNotes.join('') : <div>{cellsArray[20].cornerGrid}</div>}</div>
            <div className={cellsArray[21].classes} id="21" onClick={() => selectCell(21)}>{cellsArray[21].display === 'normal' ? cellsArray[21].value : cellsArray[21].display === 'center' ? cellsArray[21].centerNotes.join('') : <div>{cellsArray[21].cornerGrid}</div>}</div>
            <div className={cellsArray[22].classes} id="22" onClick={() => selectCell(22)}>{cellsArray[22].display === 'normal' ? cellsArray[22].value : cellsArray[22].display === 'center' ? cellsArray[22].centerNotes.join('') : <div>{cellsArray[22].cornerGrid}</div>}</div>
            <div className={cellsArray[23].classes} id="23" onClick={() => selectCell(23)}>{cellsArray[23].display === 'normal' ? cellsArray[23].value : cellsArray[23].display === 'center' ? cellsArray[23].centerNotes.join('') : <div>{cellsArray[23].cornerGrid}</div>}</div>
            <div className={cellsArray[24].classes} id="24" onClick={() => selectCell(24)}>{cellsArray[24].display === 'normal' ? cellsArray[24].value : cellsArray[24].display === 'center' ? cellsArray[24].centerNotes.join('') : <div>{cellsArray[24].cornerGrid}</div>}</div>
            <div className={cellsArray[25].classes} id="25" onClick={() => selectCell(25)}>{cellsArray[25].display === 'normal' ? cellsArray[25].value : cellsArray[25].display === 'center' ? cellsArray[25].centerNotes.join('') : <div>{cellsArray[25].cornerGrid}</div>}</div>
            <div className={cellsArray[26].classes} id="26" onClick={() => selectCell(26)}>{cellsArray[26].display === 'normal' ? cellsArray[26].value : cellsArray[26].display === 'center' ? cellsArray[26].centerNotes.join('') : <div>{cellsArray[26].cornerGrid}</div>}</div>
          </div>
          {/* middle left box */}
          <div className="box">
            <div className={cellsArray[27].classes} id="27" onClick={() => selectCell(27)}>{cellsArray[27].display === 'normal' ? cellsArray[27].value : cellsArray[27].display === 'center' ? cellsArray[27].centerNotes.join('') : <div>{cellsArray[27].cornerGrid}</div>}</div>
            <div className={cellsArray[28].classes} id="28" onClick={() => selectCell(28)}>{cellsArray[28].display === 'normal' ? cellsArray[28].value : cellsArray[28].display === 'center' ? cellsArray[28].centerNotes.join('') : <div>{cellsArray[28].cornerGrid}</div>}</div>
            <div className={cellsArray[29].classes} id="29" onClick={() => selectCell(29)}>{cellsArray[29].display === 'normal' ? cellsArray[29].value : cellsArray[29].display === 'center' ? cellsArray[29].centerNotes.join('') : <div>{cellsArray[29].cornerGrid}</div>}</div>
            <div className={cellsArray[30].classes} id="30" onClick={() => selectCell(30)}>{cellsArray[30].display === 'normal' ? cellsArray[30].value : cellsArray[30].display === 'center' ? cellsArray[30].centerNotes.join('') : <div>{cellsArray[30].cornerGrid}</div>}</div>
            <div className={cellsArray[31].classes} id="31" onClick={() => selectCell(31)}>{cellsArray[31].display === 'normal' ? cellsArray[31].value : cellsArray[31].display === 'center' ? cellsArray[31].centerNotes.join('') : <div>{cellsArray[31].cornerGrid}</div>}</div>
            <div className={cellsArray[32].classes} id="32" onClick={() => selectCell(32)}>{cellsArray[32].display === 'normal' ? cellsArray[32].value : cellsArray[32].display === 'center' ? cellsArray[32].centerNotes.join('') : <div>{cellsArray[32].cornerGrid}</div>}</div>
            <div className={cellsArray[33].classes} id="33" onClick={() => selectCell(33)}>{cellsArray[33].display === 'normal' ? cellsArray[33].value : cellsArray[33].display === 'center' ? cellsArray[33].centerNotes.join('') : <div>{cellsArray[33].cornerGrid}</div>}</div>
            <div className={cellsArray[34].classes} id="34" onClick={() => selectCell(34)}>{cellsArray[34].display === 'normal' ? cellsArray[34].value : cellsArray[34].display === 'center' ? cellsArray[34].centerNotes.join('') : <div>{cellsArray[34].cornerGrid}</div>}</div>
            <div className={cellsArray[35].classes} id="35" onClick={() => selectCell(35)}>{cellsArray[35].display === 'normal' ? cellsArray[35].value : cellsArray[35].display === 'center' ? cellsArray[35].centerNotes.join('') : <div>{cellsArray[35].cornerGrid}</div>}</div>
          </div>
          {/* middle middle box */}
          <div className="box">
            <div className={cellsArray[36].classes} id="36" onClick={() => selectCell(36)}>{cellsArray[36].display === 'normal' ? cellsArray[36].value : cellsArray[36].display === 'center' ? cellsArray[36].centerNotes.join('') : <div>{cellsArray[36].cornerGrid}</div>}</div>
            <div className={cellsArray[37].classes} id="37" onClick={() => selectCell(37)}>{cellsArray[37].display === 'normal' ? cellsArray[37].value : cellsArray[37].display === 'center' ? cellsArray[37].centerNotes.join('') : <div>{cellsArray[37].cornerGrid}</div>}</div>
            <div className={cellsArray[38].classes} id="38" onClick={() => selectCell(38)}>{cellsArray[38].display === 'normal' ? cellsArray[38].value : cellsArray[38].display === 'center' ? cellsArray[38].centerNotes.join('') : <div>{cellsArray[38].cornerGrid}</div>}</div>
            <div className={cellsArray[39].classes} id="39" onClick={() => selectCell(39)}>{cellsArray[39].display === 'normal' ? cellsArray[39].value : cellsArray[39].display === 'center' ? cellsArray[39].centerNotes.join('') : <div>{cellsArray[39].cornerGrid}</div>}</div>
            <div className={cellsArray[40].classes} id="40" onClick={() => selectCell(40)}>{cellsArray[40].display === 'normal' ? cellsArray[40].value : cellsArray[40].display === 'center' ? cellsArray[40].centerNotes.join('') : <div>{cellsArray[40].cornerGrid}</div>}</div>
            <div className={cellsArray[41].classes} id="41" onClick={() => selectCell(41)}>{cellsArray[41].display === 'normal' ? cellsArray[41].value : cellsArray[41].display === 'center' ? cellsArray[41].centerNotes.join('') : <div>{cellsArray[41].cornerGrid}</div>}</div>
            <div className={cellsArray[42].classes} id="42" onClick={() => selectCell(42)}>{cellsArray[42].display === 'normal' ? cellsArray[42].value : cellsArray[42].display === 'center' ? cellsArray[42].centerNotes.join('') : <div>{cellsArray[42].cornerGrid}</div>}</div>
            <div className={cellsArray[43].classes} id="43" onClick={() => selectCell(43)}>{cellsArray[43].display === 'normal' ? cellsArray[43].value : cellsArray[43].display === 'center' ? cellsArray[43].centerNotes.join('') : <div>{cellsArray[43].cornerGrid}</div>}</div>
            <div className={cellsArray[44].classes} id="44" onClick={() => selectCell(44)}>{cellsArray[44].display === 'normal' ? cellsArray[44].value : cellsArray[44].display === 'center' ? cellsArray[44].centerNotes.join('') : <div>{cellsArray[44].cornerGrid}</div>}</div>
          </div>
          {/* middle right box */}
          <div className="box">
            <div className={cellsArray[45].classes} id="45" onClick={() => selectCell(45)}>{cellsArray[45].display === 'normal' ? cellsArray[45].value : cellsArray[45].display === 'center' ? cellsArray[45].centerNotes.join('') : <div>{cellsArray[45].cornerGrid}</div>}</div>
            <div className={cellsArray[46].classes} id="46" onClick={() => selectCell(46)}>{cellsArray[46].display === 'normal' ? cellsArray[46].value : cellsArray[46].display === 'center' ? cellsArray[46].centerNotes.join('') : <div>{cellsArray[46].cornerGrid}</div>}</div>
            <div className={cellsArray[47].classes} id="47" onClick={() => selectCell(47)}>{cellsArray[47].display === 'normal' ? cellsArray[47].value : cellsArray[47].display === 'center' ? cellsArray[47].centerNotes.join('') : <div>{cellsArray[47].cornerGrid}</div>}</div>
            <div className={cellsArray[48].classes} id="48" onClick={() => selectCell(48)}>{cellsArray[48].display === 'normal' ? cellsArray[48].value : cellsArray[48].display === 'center' ? cellsArray[48].centerNotes.join('') : <div>{cellsArray[48].cornerGrid}</div>}</div>
            <div className={cellsArray[49].classes} id="49" onClick={() => selectCell(49)}>{cellsArray[49].display === 'normal' ? cellsArray[49].value : cellsArray[49].display === 'center' ? cellsArray[49].centerNotes.join('') : <div>{cellsArray[49].cornerGrid}</div>}</div>
            <div className={cellsArray[50].classes} id="50" onClick={() => selectCell(50)}>{cellsArray[50].display === 'normal' ? cellsArray[50].value : cellsArray[50].display === 'center' ? cellsArray[50].centerNotes.join('') : <div>{cellsArray[50].cornerGrid}</div>}</div>
            <div className={cellsArray[51].classes} id="51" onClick={() => selectCell(51)}>{cellsArray[51].display === 'normal' ? cellsArray[51].value : cellsArray[51].display === 'center' ? cellsArray[51].centerNotes.join('') : <div>{cellsArray[51].cornerGrid}</div>}</div>
            <div className={cellsArray[52].classes} id="52" onClick={() => selectCell(52)}>{cellsArray[52].display === 'normal' ? cellsArray[52].value : cellsArray[52].display === 'center' ? cellsArray[52].centerNotes.join('') : <div>{cellsArray[52].cornerGrid}</div>}</div>
            <div className={cellsArray[53].classes} id="53" onClick={() => selectCell(53)}>{cellsArray[53].display === 'normal' ? cellsArray[53].value : cellsArray[53].display === 'center' ? cellsArray[53].centerNotes.join('') : <div>{cellsArray[53].cornerGrid}</div>}</div>
          </div>
          {/* bottom left box */}
          <div className="box">
            <div className={cellsArray[54].classes} id="54" onClick={() => selectCell(54)}>{cellsArray[54].display === 'normal' ? cellsArray[54].value : cellsArray[54].display === 'center' ? cellsArray[54].centerNotes.join('') : <div>{cellsArray[54].cornerGrid}</div>}</div>
            <div className={cellsArray[55].classes} id="55" onClick={() => selectCell(55)}>{cellsArray[55].display === 'normal' ? cellsArray[55].value : cellsArray[55].display === 'center' ? cellsArray[55].centerNotes.join('') : <div>{cellsArray[55].cornerGrid}</div>}</div>
            <div className={cellsArray[56].classes} id="56" onClick={() => selectCell(56)}>{cellsArray[56].display === 'normal' ? cellsArray[56].value : cellsArray[56].display === 'center' ? cellsArray[56].centerNotes.join('') : <div>{cellsArray[56].cornerGrid}</div>}</div>
            <div className={cellsArray[57].classes} id="57" onClick={() => selectCell(57)}>{cellsArray[57].display === 'normal' ? cellsArray[57].value : cellsArray[57].display === 'center' ? cellsArray[57].centerNotes.join('') : <div>{cellsArray[57].cornerGrid}</div>}</div>
            <div className={cellsArray[58].classes} id="58" onClick={() => selectCell(58)}>{cellsArray[58].display === 'normal' ? cellsArray[58].value : cellsArray[58].display === 'center' ? cellsArray[58].centerNotes.join('') : <div>{cellsArray[58].cornerGrid}</div>}</div>
            <div className={cellsArray[59].classes} id="59" onClick={() => selectCell(59)}>{cellsArray[59].display === 'normal' ? cellsArray[59].value : cellsArray[59].display === 'center' ? cellsArray[59].centerNotes.join('') : <div>{cellsArray[59].cornerGrid}</div>}</div>
            <div className={cellsArray[60].classes} id="60" onClick={() => selectCell(60)}>{cellsArray[60].display === 'normal' ? cellsArray[60].value : cellsArray[60].display === 'center' ? cellsArray[60].centerNotes.join('') : <div>{cellsArray[60].cornerGrid}</div>}</div>
            <div className={cellsArray[61].classes} id="61" onClick={() => selectCell(61)}>{cellsArray[61].display === 'normal' ? cellsArray[61].value : cellsArray[61].display === 'center' ? cellsArray[61].centerNotes.join('') : <div>{cellsArray[61].cornerGrid}</div>}</div>
            <div className={cellsArray[62].classes} id="62" onClick={() => selectCell(62)}>{cellsArray[62].display === 'normal' ? cellsArray[62].value : cellsArray[62].display === 'center' ? cellsArray[62].centerNotes.join('') : <div>{cellsArray[62].cornerGrid}</div>}</div>
          </div>
          {/* bottom middle box */}
          <div className="box">
            <div className={cellsArray[63].classes} id="63" onClick={() => selectCell(63)}>{cellsArray[63].display === 'normal' ? cellsArray[63].value : cellsArray[63].display === 'center' ? cellsArray[63].centerNotes.join('') : <div>{cellsArray[63].cornerGrid}</div>}</div>
            <div className={cellsArray[64].classes} id="64" onClick={() => selectCell(64)}>{cellsArray[64].display === 'normal' ? cellsArray[64].value : cellsArray[64].display === 'center' ? cellsArray[64].centerNotes.join('') : <div>{cellsArray[64].cornerGrid}</div>}</div>
            <div className={cellsArray[65].classes} id="65" onClick={() => selectCell(65)}>{cellsArray[65].display === 'normal' ? cellsArray[65].value : cellsArray[65].display === 'center' ? cellsArray[65].centerNotes.join('') : <div>{cellsArray[65].cornerGrid}</div>}</div>
            <div className={cellsArray[66].classes} id="66" onClick={() => selectCell(66)}>{cellsArray[66].display === 'normal' ? cellsArray[66].value : cellsArray[66].display === 'center' ? cellsArray[66].centerNotes.join('') : <div>{cellsArray[66].cornerGrid}</div>}</div>
            <div className={cellsArray[67].classes} id="67" onClick={() => selectCell(67)}>{cellsArray[67].display === 'normal' ? cellsArray[67].value : cellsArray[67].display === 'center' ? cellsArray[67].centerNotes.join('') : <div>{cellsArray[67].cornerGrid}</div>}</div>
            <div className={cellsArray[68].classes} id="68" onClick={() => selectCell(68)}>{cellsArray[68].display === 'normal' ? cellsArray[68].value : cellsArray[68].display === 'center' ? cellsArray[68].centerNotes.join('') : <div>{cellsArray[68].cornerGrid}</div>}</div>
            <div className={cellsArray[69].classes} id="69" onClick={() => selectCell(69)}>{cellsArray[69].display === 'normal' ? cellsArray[69].value : cellsArray[69].display === 'center' ? cellsArray[69].centerNotes.join('') : <div>{cellsArray[69].cornerGrid}</div>}</div>
            <div className={cellsArray[70].classes} id="70" onClick={() => selectCell(70)}>{cellsArray[70].display === 'normal' ? cellsArray[70].value : cellsArray[70].display === 'center' ? cellsArray[70].centerNotes.join('') : <div>{cellsArray[70].cornerGrid}</div>}</div>
            <div className={cellsArray[71].classes} id="71" onClick={() => selectCell(71)}>{cellsArray[71].display === 'normal' ? cellsArray[71].value : cellsArray[71].display === 'center' ? cellsArray[71].centerNotes.join('') : <div>{cellsArray[71].cornerGrid}</div>}</div>
          </div>
          {/* bottom right box */}
          <div className="box">
            <div className={cellsArray[72].classes} id="72" onClick={() => selectCell(72)}>{cellsArray[72].display === 'normal' ? cellsArray[72].value : cellsArray[72].display === 'center' ? cellsArray[72].centerNotes.join('') : <div>{cellsArray[72].cornerGrid}</div>}</div>
            <div className={cellsArray[73].classes} id="73" onClick={() => selectCell(73)}>{cellsArray[73].display === 'normal' ? cellsArray[73].value : cellsArray[73].display === 'center' ? cellsArray[73].centerNotes.join('') : <div>{cellsArray[73].cornerGrid}</div>}</div>
            <div className={cellsArray[74].classes} id="74" onClick={() => selectCell(74)}>{cellsArray[74].display === 'normal' ? cellsArray[74].value : cellsArray[74].display === 'center' ? cellsArray[74].centerNotes.join('') : <div>{cellsArray[74].cornerGrid}</div>}</div>
            <div className={cellsArray[75].classes} id="75" onClick={() => selectCell(75)}>{cellsArray[75].display === 'normal' ? cellsArray[75].value : cellsArray[75].display === 'center' ? cellsArray[75].centerNotes.join('') : <div>{cellsArray[75].cornerGrid}</div>}</div>
            <div className={cellsArray[76].classes} id="76" onClick={() => selectCell(76)}>{cellsArray[76].display === 'normal' ? cellsArray[76].value : cellsArray[76].display === 'center' ? cellsArray[76].centerNotes.join('') : <div>{cellsArray[76].cornerGrid}</div>}</div>
            <div className={cellsArray[77].classes} id="77" onClick={() => selectCell(77)}>{cellsArray[77].display === 'normal' ? cellsArray[77].value : cellsArray[77].display === 'center' ? cellsArray[77].centerNotes.join('') : <div>{cellsArray[77].cornerGrid}</div>}</div>
            <div className={cellsArray[78].classes} id="78" onClick={() => selectCell(78)}>{cellsArray[78].display === 'normal' ? cellsArray[78].value : cellsArray[78].display === 'center' ? cellsArray[78].centerNotes.join('') : <div>{cellsArray[78].cornerGrid}</div>}</div>
            <div className={cellsArray[79].classes} id="79" onClick={() => selectCell(79)}>{cellsArray[79].display === 'normal' ? cellsArray[79].value : cellsArray[79].display === 'center' ? cellsArray[79].centerNotes.join('') : <div>{cellsArray[79].cornerGrid}</div>}</div>
            <div className={cellsArray[80].classes} id="80" onClick={() => selectCell(80)}>{cellsArray[80].display === 'normal' ? cellsArray[80].value : cellsArray[80].display === 'center' ? cellsArray[80].centerNotes.join('') : <div>{cellsArray[80].cornerGrid}</div>}</div>
          </div>
        </div>
      </div>

      {/* middle for the buttons container */}
      <div className="buttons-container">
        <button className="type-button chosen-type" id="normal-btn" onClick={(e) => changeType(e.target.id)} style={{opacity : digitType === 'normal' ? 1 : 0.9, backgroundColor : digitType === 'normal' ? '#4c87b3' : '#adb7c1'}} >Normal</button>
        <button className="type-button" id="center-btn" onClick={(e) => changeType(e.target.id)} style={{opacity : digitType === 'center' ? 1 : 0.9, backgroundColor : digitType === 'center' ? '#4c87b3' : '#adb7c1'}} >Center</button>
        <button className="type-button" id="corner-btn" onClick={(e) => changeType(e.target.id)} style={{opacity : digitType === 'corner' ? 1 : 0.9, backgroundColor : digitType === 'corner' ? '#4c87b3' : '#adb7c1'}} >Corner</button>
      </div>

      {/* right hand side for keys container */}
      <div className="keys-container">
        <div className="key-pad">
          <button className="key" onClick={() => inputDigit('1')}>1</button>
          <button className="key" onClick={() => inputDigit('2')}>2</button>
          <button className="key" onClick={() => inputDigit('3')}>3</button>
          <button className="key" onClick={() => inputDigit('4')}>4</button>
          <button className="key" onClick={() => inputDigit('5')}>5</button>
          <button className="key" onClick={() => inputDigit('6')}>6</button>
          <button className="key" onClick={() => inputDigit('7')}>7</button>
          <button className="key" onClick={() => inputDigit('8')}>8</button>
          <button className="key" onClick={() => inputDigit('9')}>9</button>
          <button className="clear-btn" onClick={clearDigit} > <FontAwesomeIcon icon={faXmark} /> </button>
        </div>
      </div>
    </div>
  );
}

export default App;