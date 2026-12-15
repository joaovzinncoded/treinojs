function calcCpf(entradaCpf) {
  if (typeof entradaCpf == "string") {
    let cpfLimpo = (entradaCpf.replaceAll(/\D/g, ""))
    const pesos1 = [10, 9, 8, 7, 6, 5, 4, 3, 2];
    const pesos2 = [11, 10, 9, 8, 7, 6, 5, 4, 3, 2]
    let todosIguais = true
    if (cpfLimpo.length == 11)
      for (let i = 1; i < cpfLimpo.length; i++) {
        if (cpfLimpo[i] !== cpfLimpo[0])
          todosIguais = false;
      } else return "CPF INVÁLIDO"

    if (todosIguais !== true
    ) {
      const primeirosDigitos = (cpfLimpo.split("")).slice(0,9)
      let resto1 = ((primeirosDigitos.map((primeirosDigitos, indice) => primeirosDigitos * pesos1[indice])
        .reduce((acumulador, valor) => acumulador + valor, 0))
        * 10 % 11)
      if (resto1 >= 10)
        resto1 = 0
      if (resto1 == cpfLimpo[9])
      {
        let segundosDigitos = ((cpfLimpo.slice(0,9)).split(""))
        segundosDigitos.push(resto1)
        let resto2 = (((segundosDigitos.map((segundosDigitos, indice) => segundosDigitos * pesos2[indice]))
          .reduce((acumulador, valor) => acumulador + valor, 0))
          * 10 % 11)
        if (resto2 >= 10)
          resto2 = 0

        if (resto2 == cpfLimpo[10])
          return "CPF VÁLIDO"
        else return "CPF INVÁLIDO"
      } else return "CPF INVÁLIDO"
    } else return "CPF INVÁLIDO"
  } else return "CPF INVÁLIDO"
}
console.log(calcCpf("206.501.960-31"))