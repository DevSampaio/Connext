import React from "react";
import './ChatIntro.css'
import Cell from '../imgs/cell.png'

export default () => {
  return(
    <div className="chatIntro">
      <img src={Cell}/>
      <h1>Matenha seu celular conectado</h1>
      <h2>O Connext conecta ao seu telefone para sicronizar suas mensagens. Para reduzir o uso de dados, conetre seu telefone a uma rede Wi-Fi</h2>
    </div>
  )
};