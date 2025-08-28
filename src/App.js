import { useState } from "react";

export default function Game() {
  const [history, setHistory] = useState([Array(9).fill(null)]);
  const [currentMove, setCurrentMove] = useState(0);
  const [isSortReverse, setIsSortReverse] = useState(false);
  const squares = history[currentMove];
  const xIsNext = currentMove % 2 === 0;
  const [coordinateHistory, setCoordinateHistory] = useState([
    Array(9).fill(null),
  ]);

  const onPlay = (nextSquares, move) => {
    let nextHistory = [...history.slice(0, currentMove + 1), nextSquares];
    let nextCoordinateHistory = [
      ...coordinateHistory.slice(0, currentMove + 1),
      getCoordinates(move),
    ];
    setCoordinateHistory(nextCoordinateHistory);
    setCurrentMove(currentMove + 1);
    setHistory(nextHistory);
  };

  let pastMoves = history.map((moves, i) => {
    let content;
    let description;
    if (i === 0) {
      description = "Go to game start";
      content = <button onClick={() => jumpTo(i)}>{description}</button>;
    } else if (i === history.length - 1) {
      description = `You are at move ${i}`;
      content = <span>{description}</span>;
    } else {
      let coordinates = coordinateHistory[i];
      let x = coordinates[0];
      let y = coordinates[1];
      console.log(x, y);
      description = "Jump to: " + i.toString() + ` coordinates: [${x},${y}]`;
      content = <button onClick={() => jumpTo(i)}>{description}</button>;
    }
    return <li key={i}>{content}</li>;
  });
  if (isSortReverse) {
    pastMoves = pastMoves.reverse();
  }

  function jumpTo(i) {
    setCurrentMove(i);
  }

  function sortMoves() {
    setIsSortReverse(!isSortReverse);
  }

  return (
    <div className="game">
      <div className="game-board">
        <Board xIsNext={xIsNext} squares={squares} onPlay={onPlay} />
      </div>
      <div className="game-info">
        <button onClick={sortMoves}>{isSortReverse ? "⬆️" : "⬇️"}</button>
        <ol>{pastMoves}</ol>
      </div>
    </div>
  );
}

function Board({ xIsNext, squares, onPlay }) {
  function handleClick(i) {
    if (squares[i] || calculateWinner(squares)) {
      return;
    }
    nextSquares = squares.slice();
    if (xIsNext) {
      nextSquares[i] = "X";
    } else {
      nextSquares[i] = "O";
    }
    onPlay(nextSquares, i);
  }

  const winner = calculateWinner(squares);
  const gridFull = isGridFull(squares);
  let status;
  if (winner) {
    const winningSquare = winner[0];
    status = "Winner: " + squares[winningSquare];
  } else if (gridFull) {
    status = "Result is a draw";
  } else {
    status = "Next Move: " + (xIsNext ? "X" : "O");
  }

  let currBoard = [];
  for (let i = 0; i < 3; i++) {
    let row = [];
    for (let j = 0; j < 3; j++) {
      row.push(
        <Square
          key={j}
          className={winner && winner.includes(i * 3 + j) ? "winner" : ""}
          value={squares[i * 3 + j]}
          handleClick={() => handleClick(i * 3 + j)}
        />
      );
    }
    currBoard.push(
      <div key={i} className="board-row">
        {row}
      </div>
    );
  }

  return (
    <div>
      <div className="status">{status}</div>
      <div>{currBoard}</div>
    </div>
  );
}

function Square({ value, handleClick, className }) {
  return (
    <button className={"square " + className} onClick={handleClick}>
      {value}
    </button>
  );
}

function calculateWinner(squares) {
  const lines = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    [0, 4, 8],
    [2, 4, 6],
  ];
  for (let i = 0; i < lines.length; i++) {
    const [a, b, c] = lines[i];
    if (squares[a] && squares[a] === squares[b] && squares[a] === squares[c]) {
      return [a, b, c];
    }
  }
  return null;
}

function isGridFull(squares) {
  let full = true;
  for (square of squares) {
    if (!square) {
      full = false;
      break;
    }
  }
  return full;
}

function getCoordinates(i) {
  let x = Math.floor(i / 3) + 1;
  let y = (i % 3) + 1;
  return [x, y];
}
