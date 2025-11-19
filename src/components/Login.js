import React from "react";
import "./Login.css";
import Api from "../Api";
import Avatar_1 from "../imgs/Avatar_1.jpg";
import Google from "../imgs/google.png";
import Git from "../imgs/github.png";

export default ({onReceive}) => {
  const handleGoogleLogin = async () => {
    let result = await Api.googlePopup();
    if (result) {
      onReceive(result.user);
    } else {
      alert("Erro ao logar com Google!");
    }
  };

  const handleGitLogin = async () => {
    let result = await Api.gitPoop();
    if(result) {
      onReceive(result.user);
    }else{
      alert("Erro ao logar com o Git-Hub");
    }
  }

  return (
    <div className="Container">
      <div className="Container-img">
           <img src={Avatar_1}/>
      </div>

      <div className="Container-Login">
        <div className="Create-account">
            <h1>Criar Conta...</h1>
            <div className="SocialApps">
              <div className="Google" onClick={handleGoogleLogin}><img src={Google}/><p>Entrar com o Google</p></div>
              <div className="Git" onClick={handleGitLogin}><img src={Git}/><p>Entrar com o GitHub</p></div>
            </div>
        </div>

        <div className="infos">
            <div>
              <p>Nome</p>
              <input type="text" placeholder="Digite seu nome"/>
            </div>

            <div>
              <p>Email</p>
              <input type="text" placeholder="Digite seu Email"/>
            </div>

            <div>
              <p>Senha</p>
              <input type="password" placeholder="Digite sua Senha"/>
            </div>

            <div>
              <p>Confirmar senha</p>
              <input type="password" placeholder="Repita sua senha"/>
            </div>

            <div className="footer">
              <div className="check">
                <input type="checkbox"/>
                <p>Concordo com os termos de condições</p>
              </div>
              <button>Cadastre-se</button>
            </div>
        </div>
      </div>      
    </div>
  );
};