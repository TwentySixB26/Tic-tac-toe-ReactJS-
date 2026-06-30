
/* eslint-disable no-useless-assignment */
import { useState } from 'react'
// import reactLogo from './assets/react.svg'
// import viteLogo from './assets/vite.svg'
// import heroImg from './assets/hero.png'
// import './App.css'

function Square({value, onSquareClick}) {
  return <button className='square' onClick={onSquareClick}>{value}</button>
}


//untuk menangani siapa pemenang
function calculateWinner(squares) {
  // aturan jika pemain ingin win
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
  
  // telusuri menggunakan looping apakah ada squares yg sama dengan aturan(line)
  for (let i = 0; i < lines.length; i++) {
    const [a , b , c] = lines[i];         //menyimpan aturan (lines), dan datanya bisa berganti sesuai iterasi (i)
    
    // cari apakah ada square pada index tertentu yg memiliki value yg sama dengan aturan(lines) pada iterasi yg dijalankan
    if (squares[a] && squares[a]=== squares[b] && squares[a]=== squares[c] ) {
      return squares[a]         // jika ada maka akan mengembalikan nilai tersebut, bisa 'X' atau 'O' 
    }
  }

  return false ; 

}



function Board({xIsNext, squares, onPlay}) {

  function handleClick(i) {

    if (squares[i] || calculateWinner(squares)) return ;    
    // jika square telah dipilih, maka player tidak bisa memilih lagi. jadi sistem langsung melakukan return tanpa mengeksesuki code yg selanjutnya dibawah atau 
    // apakah sudah ada pemenangnya, jika ya maka code yg kebawah tidak akan dieksekusi



    // slice() adalah method untuk mengambil sebagian elemen dari sebuah array dan mengembalikannya sebagai array baru tanpa mengubah array asli. Jadi, ia berguna untuk membuat salinan sebagian data dengan aman.
    // contoh 
    // const fruits = ["Banana", "Orange", "Lemon", "Apple", "Mango"];

    // Ambil dari index 1 sampai sebelum index 3
    // const citrus = fruits.slice(1, 3);
    // console.log(citrus); // ["Orange", "Lemon"]

    // Ambil dari index 2 sampai akhir
    // console.log(fruits.slice(2)); // ["Lemon", "Apple", "Mango"]

    // Ambil 2 elemen terakhir
    // console.log(fruits.slice(-2)); // ["Apple", "Mango"]

    // Salin seluruh array
    // console.log(fruits.slice()); // ["Banana", "Orange", "Lemon", "Apple", "Mango"]
    const nextSquares = squares.slice() ;         // mengambil data squares atau menduplicate data squares lalu menyimpan ke dalam variabel nextQuares

    // melakuka cek apakah giliran X (player 1) atau O (player 2), jika true maka giliran X
    nextSquares[i] = xIsNext ? 'X' : 'O' ;
    //timpa data nextSquares pada index[i] dengan 'X' sesuai pada squares yg dipilih pada bagian return jika true
    // timpa data nextSquares pada index[i] dengan 'O' sesuai pada squares yg dipilih pada bagian return jika false

    onPlay(nextSquares) ;       // untuk menjalanka function HandlePlay pada func Game(), dan membawa props nextSquare yakni player memilih square sesuai index pada nextSquares[i]
  }

  const winner = calculateWinner(squares) ; 
  let status = '' ;  
  if (winner) {
    status = 'pemenangnya adalah' + winner ;
  } else {
    status = xIsNext ? 'sekarang giliran X' : 'sekarang giliran O'
  }

  return (
    <>
      <div className='status'>
        {status}
      </div>
      <div className='board'>
          {/* kotak permainan */}

          {/* mengambil elemen square sesuai pada function square, serta mengirimkan value dan function handleclick */}
          <Square value={squares[0]} onSquareClick={() => handleClick(0)}/>
          <Square value={squares[1]} onSquareClick={() => handleClick(1)}/>
          <Square value={squares[2]} onSquareClick={() => handleClick(2)}/>
          <Square value={squares[3]} onSquareClick={() => handleClick(3)}/>
          <Square value={squares[4]} onSquareClick={() => handleClick(4)}/>
          <Square value={squares[5]} onSquareClick={() => handleClick(5)}/>
          <Square value={squares[6]} onSquareClick={() => handleClick(6)}/>
          <Square value={squares[7]} onSquareClick={() => handleClick(7)}/>
          <Square value={squares[8]} onSquareClick={() => handleClick(8)}/>
          
          {/* akhir kotak permainan */}
      </div>
    </>
  )
}


function Game() {

  const [xIsNext,setXIsNext] = useState(true) ;           // menymimpan nilai X, ketika player 1 telah memilih square maka akan berubah menjadi false sehingga giliran selanjutnya adalah player 2 (O)
  
  const [history,sethistory] = useState([Array(9).fill(null)]) // menyimpan kumpulan square berupa array

  const [currentMove, setCurrentMove] = useState(0) ;       // move ketika player ingin pindah history, set awal pasti 0 karna player belum memilih akan pindah ke move yg mana 

  const currentSquares = history[currentMove];       // history yg sedang terjadi atau kejadian yg sedang berlangsung 

  //function untuk berpindah move, mendapatkan parameter sesuai yg dikirim lewat button
  function jumpTo(nextMove) {
    setCurrentMove(nextMove)          // mengisi move baru agar dapat berpindah ke history sesuai move yg dipilih 
    setXIsNext(nextMove % 2 === 0)    // menentukan player mana yg akan memilih square ketika pindah move

  }
  
  // memtakan semua moves untuk player bisa berpindah history
  const moves = history.map((squares, move) => {
    let description = '';     // deksripsi awal akan diberikan nilai kosong
    if (move > 0) {           // ketika move lebih besar dari 0 atau terdapat move yg lain berarti player pernah memilih salah satu square
      description = 'Go to move #' + move;      // sistem akan menampilkan deksripsi berupada move kebera agar user dapat berpindah history 
    } else {  
      description = 'Go to game start';         // jika player blm pernah memilih square atau state awal (ketika square masih kosong dan bernilai null) maka akan menampilkan start game 
    }

    return (
      <li key={move}>
        <button onClick={() => jumpTo(move)}>{description}</button>
      </li>
    );
  });


  function handlePlay(nextSquares){

    const nextHistory = [...history.slice(0, currentMove+1), nextSquares] ;       // ambil data history berdasarkan move yg terjadi, lalu lakukan duplicate dan masukan nextSquares terbaru 
    sethistory(nextHistory) ; 
    setCurrentMove(nextHistory.length-1)
    setXIsNext(!xIsNext) ;      //menganti data xIsNext, jika data sebelumnya true maka akan di set menjadi false dan jika data false pun sebaliknya. 
  }

  return (
    <div className='game'>
      <div className="game-board">
          <Board xIsNext={xIsNext} squares={currentSquares} onPlay={handlePlay} />
      </div>
      <div className="game-info">
        <ol>
          {moves}
        </ol>
      </div>
    </div>
  )
}
export default Game 