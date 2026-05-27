const bancoDados = {
    microcontroladores: {
        arduino: {
            nome: "Arduino",
            modelos: ["Uno R3", "Mega 2560", "Nano", "Leonardo"],
            aplicacoes: {
                sala: ["Projetos de sensores básicos", "Robótica iniciante"],
                casa: ["Automação de rega de plantas", "Iluminação inteligente simples"],
                industria: ["Prototipagem rápida", "Interface de teste de componentes"]
            }
        },
        esp32: {
            nome: "ESP32",
            modelos: ["S3", "Dev Module", "P4", "C6"],
            aplicacoes: {
                sala: ["IoT na educação", "Servidor Web em sala de aula"],
                casa: ["Monitoramento de segurança Wi-Fi", "Controle de áudio inteligente"],
                industria: ["Coleta de dados industriais (IIoT)", "Gateway de comunicação BLE"]
            }
        }
    },
    perguntas: [
        { id: 1, texto: "Precisa de Wi-Fi ou Bluetooth?", a: "Sim", b: "Não", peso: { esp32: 2, arduino: 0 } },
        { id: 2, texto: "É um projeto industrial?", a: "Sim", b: "Não", peso: { esp32: 2, arduino: 1 } },
        { id: 3, texto: "É iniciante em programação?", a: "Sim", b: "Não", peso: { arduino: 2, esp32: 0 } },
        { id: 4, texto: "Precisa de muita memória/processamento?", a: "Sim", b: "Não", peso: { esp32: 2, arduino: 0 } },
        { id: 5, texto: "O custo é o fator mais importante?", a: "Sim", b: "Não", peso: { arduino: 1, esp32: 0 } }
    ]
};