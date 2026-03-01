// ===========================================
// AstroKids - Versão 5.0 (SEGURA E ROBUSTA)
// ===========================================

// ===== UTILITÁRIOS =====
const Utils = {
    // Sanitização contra XSS
    sanitizar(str) {
        if (!str) return '';
        const div = document.createElement('div');
        div.textContent = str;
        return div.innerHTML;
    },

    // Embaralhar array
    shuffle(arr) {
        const a = [...arr];
        for (let i = a.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [a[i], a[j]] = [a[j], a[i]];
        }
        return a;
    },

    // Pegar item aleatório
    pick(arr) {
        return arr[Math.floor(Math.random() * arr.length)];
    },

    // Fallback seguro
    safe(fn, fallback = '') {
        try {
            return fn() ?? fallback;
        } catch {
            return fallback;
        }
    },

    // Mostrar mensagem (toast)
    toast(msg) {
        const toast = document.getElementById('toast');
        toast.textContent = msg;
        toast.classList.add('show');
        setTimeout(() => toast.classList.remove('show'), 3000);
    },

    // Limpar mensagens de erro
    limparErros() {
        document.querySelectorAll('.erro-msg').forEach(el => el.textContent = '');
    }
};

// ===== BANCO DE DADOS (15 TEMAS COMPLETOS) =====
const Banco = {
    animais: {
        emoji: '🦁',
        titulo: 'Animais da Savana',
        intro: {
            4: '{n}, olha quantos animais! Vamos aprender as letras deles?',
            5: '{n}, os animais da savana precisam de você! Explore as sílabas!',
            6: '{n}, cientista dos animais! Hora de ler e escrever como um expert!'
        },
        frase: {
            4: 'Reconheceu todas as letras! 🦁 Incrível!',
            5: 'As sílabas da savana não têm segredo pra você! 🌟',
            6: 'Escreveu como um verdadeiro biólogo! 🏆'
        },
        criativo: {
            4: 'Desenhe o animal que mais gostou e tente escrever a letra inicial!',
            5: 'Desenhe seu animal favorito da savana e escreva o nome embaixo!',
            6: 'Desenhe uma cena da savana e escreva os nomes de pelo menos 3 animais!'
        },
        palavras: [
            { texto: 'LEÃO', emoji: '🦁', silabas: ['LE', 'ÃO'] },
            { texto: 'ZEBRA', emoji: '🦓', silabas: ['ZE', 'BRA'] },
            { texto: 'GIRAFA', emoji: '🦒', silabas: ['GI', 'RA', 'FA'] },
            { texto: 'COBRA', emoji: '🐍', silabas: ['CO', 'BRA'] },
            { texto: 'ELEFANTE', emoji: '🐘', silabas: ['E', 'LE', 'FAN', 'TE'] },
            { texto: 'MACACO', emoji: '🐒', silabas: ['MA', 'CA', 'CO'] },
            { texto: 'CROCODILO', emoji: '🐊', silabas: ['CRO', 'CO', 'DI', 'LO'] },
            { texto: 'LEOPARDO', emoji: '🐆', silabas: ['LE', 'O', 'PAR', 'DO'] }
        ],
        frases: [
            { txt: 'O leão come', lacuna: 'CARNE', ops: ['CARNE', 'LIVRO', 'AVIÃO'], emoji: '🦁' },
            { txt: 'A girafa tem o pescoço', lacuna: 'LONGO', ops: ['LONGO', 'FRIO', 'AZUL'], emoji: '🦒' },
            { txt: 'O elefante é muito', lacuna: 'GRANDE', ops: ['GRANDE', 'PEQUENO', 'RÁPIDO'], emoji: '🐘' },
            { txt: 'A zebra tem listras', lacuna: 'PRETAS', ops: ['PRETAS', 'ROSAS', 'AZUIS'], emoji: '🦓' },
            { txt: 'O macaco pula nas', lacuna: 'ÁRVORES', ops: ['ÁRVORES', 'PEDRAS', 'NUVENS'], emoji: '🐒' }
        ],
        rimas: {
            ancora: { texto: 'LEÃO', emoji: '🦁' },
            ops: [
                { texto: 'DRAGÃO', emoji: '🐉', ok: true },
                { texto: 'BALÃO', emoji: '🎈', ok: true },
                { texto: 'GIRAFA', emoji: '🦒', ok: false },
                { texto: 'MELÃO', emoji: '🍈', ok: true },
                { texto: 'COBRA', emoji: '🐍', ok: false },
                { texto: 'FEIJÃO', emoji: '🫘', ok: true }
            ]
        },
        aquec: {
            4: {
                inst: 'Fale o nome de cada animal. Quais começam com a mesma LETRA? Pinte com a mesma cor!',
                figs: [
                    { emoji: '🦁', nome: 'LEÃO', info: 'L' },
                    { emoji: '🦎', nome: 'LAGARTO', info: 'L' },
                    { emoji: '🐘', nome: 'ELEFANTE', info: 'E' },
                    { emoji: '🐆', nome: 'LEOPARDO', info: 'L' },
                    { emoji: '🦊', nome: 'RAPOSA', info: 'R' },
                    { emoji: '🐍', nome: 'RÉPTIL', info: 'R' }
                ]
            },
            5: {
                inst: 'Fale em voz alta. Quais começam com a mesma SÍLABA? Circule os pares!',
                figs: [
                    { emoji: '🦁', nome: 'LEÃO', info: 'LE' },
                    { emoji: '🦎', nome: 'LAGARTO', info: 'LA' },
                    { emoji: '🐘', nome: 'ELEFANTE', info: 'EL' },
                    { emoji: '🐆', nome: 'LEOPARDO', info: 'LE' },
                    { emoji: '🦊', nome: 'RAPOSA', info: 'RA' },
                    { emoji: '🦏', nome: 'RINOCERONTE', info: 'RI' }
                ]
            },
            6: {
                inst: 'Leia cada palavra em voz alta e bata palmas para cada sílaba. Escreva o número!',
                figs: [
                    { emoji: '🦁', nome: 'LEÃO', info: '2' },
                    { emoji: '🦒', nome: 'GIRAFA', info: '3' },
                    { emoji: '🐘', nome: 'ELEFANTE', info: '4' },
                    { emoji: '🦓', nome: 'ZEBRA', info: '2' },
                    { emoji: '🐊', nome: 'JACARÉ', info: '3' },
                    { emoji: '🐍', nome: 'COBRA', info: '2' }
                ]
            }
        }
    },

    mar: {
        emoji: '🌊',
        titulo: 'Fundo do Mar',
        intro: {
            4: '{n}, vamos mergulhar! O oceano esconde tantas letras!',
            5: '{n}, prepare o equipamento de mergulho! As sílabas do mar te esperam!',
            6: '{n}, explorador marinho! Hora de ler e escrever os segredos do oceano!'
        },
        frase: {
            4: 'Mergulhou fundo nas letras! 🌊',
            5: 'Navegou pelas sílabas como um peixe! 🐟',
            6: 'Desbravou as palavras do oceano! 🦈'
        },
        criativo: {
            4: 'Desenhe um animal marinho e tente escrever a letra inicial!',
            5: 'Desenhe seu animal do mar favorito e escreva o nome!',
            6: 'Crie uma cena do fundo do mar e nomeie pelo menos 3 animais!'
        },
        palavras: [
            { texto: 'PEIXE', emoji: '🐟', silabas: ['PEI', 'XE'] },
            { texto: 'POLVO', emoji: '🐙', silabas: ['POL', 'VO'] },
            { texto: 'TUBARÃO', emoji: '🦈', silabas: ['TU', 'BA', 'RÃO'] },
            { texto: 'BALEIA', emoji: '🐳', silabas: ['BA', 'LEI', 'A'] },
            { texto: 'CORAL', emoji: '🪸', silabas: ['CO', 'RAL'] },
            { texto: 'CAMARÃO', emoji: '🦐', silabas: ['CA', 'MA', 'RÃO'] },
            { texto: 'TARTARUGA', emoji: '🐢', silabas: ['TAR', 'TA', 'RU', 'GA'] },
            { texto: 'CAVALO-MARINHO', emoji: '🐴', silabas: ['CA', 'VA', 'LO', 'MA', 'RI', 'NHO'] }
        ],
        frases: [
            { txt: 'O tubarão nada no', lacuna: 'MAR', ops: ['MAR', 'CÉU', 'CAMPO'], emoji: '🦈' },
            { txt: 'A baleia é muito', lacuna: 'GRANDE', ops: ['GRANDE', 'PEQUENA', 'RÁPIDA'], emoji: '🐳' },
            { txt: 'O polvo tem oito', lacuna: 'BRAÇOS', ops: ['BRAÇOS', 'OLHOS', 'PERNAS'], emoji: '🐙' },
            { txt: 'O peixe respira com as', lacuna: 'GUELRAS', ops: ['GUELRAS', 'ASAS', 'PATAS'], emoji: '🐟' },
            { txt: 'A tartaruga tem um', lacuna: 'CASCO', ops: ['CASCO', 'CHAPÉU', 'LENÇO'], emoji: '🐢' }
        ],
        rimas: {
            ancora: { texto: 'MAR', emoji: '🌊' },
            ops: [
                { texto: 'NADAR', emoji: '🏊', ok: true },
                { texto: 'POLVO', emoji: '🐙', ok: false },
                { texto: 'PESCAR', emoji: '🎣', ok: true },
                { texto: 'CORAL', emoji: '🪸', ok: false },
                { texto: 'VOAR', emoji: '🦅', ok: true },
                { texto: 'BALEIA', emoji: '🐳', ok: false }
            ]
        },
        aquec: {
            4: {
                inst: 'Fale cada nome. Quais começam com a mesma LETRA? Pinte com a mesma cor!',
                figs: [
                    { emoji: '🐟', nome: 'PEIXE', info: 'P' },
                    { emoji: '🐙', nome: 'POLVO', info: 'P' },
                    { emoji: '🦈', nome: 'TUBARÃO', info: 'T' },
                    { emoji: '🐳', nome: 'BALEIA', info: 'B' },
                    { emoji: '🦐', nome: 'CAMARÃO', info: 'C' },
                    { emoji: '🪸', nome: 'CORAL', info: 'C' }
                ]
            },
            5: {
                inst: 'Quais começam com a mesma SÍLABA? Circule os pares!',
                figs: [
                    { emoji: '🐟', nome: 'PEIXE', info: 'PE' },
                    { emoji: '🐚', nome: 'PEDRA', info: 'PE' },
                    { emoji: '🐳', nome: 'BALEIA', info: 'BA' },
                    { emoji: '🎈', nome: 'BALÃO', info: 'BA' },
                    { emoji: '🦈', nome: 'TUBARÃO', info: 'TU' },
                    { emoji: '🌊', nome: 'TURBILHÃO', info: 'TU' }
                ]
            },
            6: {
                inst: 'Leia e bata palmas para cada sílaba. Escreva o número!',
                figs: [
                    { emoji: '🐟', nome: 'PEIXE', info: '2' },
                    { emoji: '🐙', nome: 'POLVO', info: '2' },
                    { emoji: '🐳', nome: 'BALEIA', info: '3' },
                    { emoji: '🦈', nome: 'TUBARÃO', info: '3' },
                    { emoji: '🦐', nome: 'CAMARÃO', info: '3' },
                    { emoji: '🪸', nome: 'CORAL', info: '2' }
                ]
            }
        }
    },

    floresta: {
        emoji: '🌳',
        titulo: 'Floresta e Natureza',
        intro: {
            4: '{n}, bem-vindo à floresta! Vamos descobrir as letras dos seus moradores?',
            5: '{n}, a floresta guarda sílabas escondidas! Você vai encontrá-las?',
            6: '{n}, naturalista das palavras! Leia e escreva sobre a floresta!'
        },
        frase: {
            4: 'Cresceu como uma árvore aprendendo as letras! 🌳',
            5: 'Voou pelas sílabas como uma borboleta! 🦋',
            6: 'A floresta das palavras é toda sua agora! 🌿'
        },
        criativo: {
            4: 'Desenhe um animal da floresta e tente escrever a letra inicial!',
            5: 'Desenhe seu bicho favorito da mata e escreva o nome!',
            6: 'Desenhe uma cena da floresta e nomeie pelo menos 3 animais!'
        },
        palavras: [
            { texto: 'SAPO', emoji: '🐸', silabas: ['SA', 'PO'] },
            { texto: 'BORBOLETA', emoji: '🦋', silabas: ['BOR', 'BO', 'LE', 'TA'] },
            { texto: 'RAPOSA', emoji: '🦊', silabas: ['RA', 'PO', 'SA'] },
            { texto: 'COELHO', emoji: '🐰', silabas: ['CO', 'E', 'LHO'] },
            { texto: 'CORUJA', emoji: '🦉', silabas: ['CO', 'RU', 'JA'] },
            { texto: 'VEADO', emoji: '🦌', silabas: ['VE', 'A', 'DO'] },
            { texto: 'ESQUILO', emoji: '🐿️', silabas: ['ES', 'QUI', 'LO'] },
            { texto: 'LOBO', emoji: '🐺', silabas: ['LO', 'BO'] }
        ],
        frases: [
            { txt: 'O sapo pula na', lacuna: 'LAGOA', ops: ['LAGOA', 'ESCOLA', 'CIDADE'], emoji: '🐸' },
            { txt: 'A borboleta tem asas', lacuna: 'COLORIDAS', ops: ['COLORIDAS', 'PESADAS', 'FRIAS'], emoji: '🦋' },
            { txt: 'A raposa é muito', lacuna: 'ESPERTA', ops: ['ESPERTA', 'LENTA', 'GRANDE'], emoji: '🦊' },
            { txt: 'A coruja voa de', lacuna: 'NOITE', ops: ['NOITE', 'MANHÃ', 'TARDE'], emoji: '🦉' },
            { txt: 'O esquilo come', lacuna: 'NOZES', ops: ['NOZES', 'PIZZA', 'MACARRÃO'], emoji: '🐿️' }
        ],
        rimas: {
            ancora: { texto: 'SAPO', emoji: '🐸' },
            ops: [
                { texto: 'PATO', emoji: '🦆', ok: true },
                { texto: 'GATO', emoji: '🐱', ok: true },
                { texto: 'BORBOLETA', emoji: '🦋', ok: false },
                { texto: 'RATO', emoji: '🐭', ok: true },
                { texto: 'COBRA', emoji: '🐍', ok: false },
                { texto: 'MATO', emoji: '🌿', ok: true }
            ]
        },
        aquec: {
            4: {
                inst: 'Quais começam com a mesma LETRA? Pinte com a mesma cor!',
                figs: [
                    { emoji: '🐸', nome: 'SAPO', info: 'S' },
                    { emoji: '🌲', nome: 'SERINGUEIRA', info: 'S' },
                    { emoji: '🦋', nome: 'BORBOLETA', info: 'B' },
                    { emoji: '🐝', nome: 'BESOURO', info: 'B' },
                    { emoji: '🦊', nome: 'RAPOSA', info: 'R' },
                    { emoji: '🐰', nome: 'RATINHO', info: 'R' }
                ]
            },
            5: {
                inst: 'Quais começam com a mesma SÍLABA? Circule os pares!',
                figs: [
                    { emoji: '🐸', nome: 'SAPO', info: 'SA' },
                    { emoji: '🌿', nome: 'SAMAMBAIA', info: 'SA' },
                    { emoji: '🦋', nome: 'BORBOLETA', info: 'BO' },
                    { emoji: '🐦', nome: 'BEIJA-FLOR', info: 'BE' },
                    { emoji: '🦊', nome: 'RAPOSA', info: 'RA' },
                    { emoji: '🐰', nome: 'RATINHO', info: 'RA' }
                ]
            },
            6: {
                inst: 'Leia e bata palmas. Escreva o número de sílabas!',
                figs: [
                    { emoji: '🐸', nome: 'SAPO', info: '2' },
                    { emoji: '🦊', nome: 'RAPOSA', info: '3' },
                    { emoji: '🐰', nome: 'COELHO', info: '3' },
                    { emoji: '🦋', nome: 'BORBOLETA', info: '4' },
                    { emoji: '🌲', nome: 'PINHEIRO', info: '3' },
                    { emoji: '🦉', nome: 'CORUJA', info: '3' }
                ]
            }
        }
    },

    fazenda: {
        emoji: '🐄',
        titulo: 'Na Fazenda',
        intro: {
            4: '{n}, bem-vindo à fazenda! Os animais mal podem esperar para te ensinar as letras!',
            5: '{n}, a fazenda está cheia de sílabas escondidas! Pronto para descobri-las?',
            6: '{n}, leia e escreva os nomes dos animais como um verdadeiro fazendeiro!'
        },
        frase: {
            4: 'Trabalhou direitinho na fazenda das letras! 🌾',
            5: 'A fazenda de sílabas está florescendo! 🌻',
            6: 'Colheita de palavras completa! 🏆'
        },
        criativo: {
            4: 'Desenhe seu animal favorito da fazenda e escreva a letra inicial!',
            5: 'Desenhe um cenário da fazenda e escreva os nomes dos animais!',
            6: 'Crie a fazenda dos sonhos e escreva os nomes de todos os animais!'
        },
        palavras: [
            { texto: 'VACA', emoji: '🐄', silabas: ['VA', 'CA'] },
            { texto: 'GALINHA', emoji: '🐔', silabas: ['GA', 'LI', 'NHA'] },
            { texto: 'PORCO', emoji: '🐷', silabas: ['POR', 'CO'] },
            { texto: 'CAVALO', emoji: '🐴', silabas: ['CA', 'VA', 'LO'] },
            { texto: 'OVELHA', emoji: '🐑', silabas: ['O', 'VE', 'LHA'] },
            { texto: 'GALO', emoji: '🐓', silabas: ['GA', 'LO'] },
            { texto: 'CARNEIRO', emoji: '🐏', silabas: ['CAR', 'NEI', 'RO'] },
            { texto: 'PATO', emoji: '🦆', silabas: ['PA', 'TO'] }
        ],
        frases: [
            { txt: 'A vaca nos dá', lacuna: 'LEITE', ops: ['LEITE', 'SUCO', 'CAFÉ'], emoji: '🐄' },
            { txt: 'A galinha bota', lacuna: 'OVOS', ops: ['OVOS', 'PEDRAS', 'FLORES'], emoji: '🐔' },
            { txt: 'O cavalo corre muito', lacuna: 'RÁPIDO', ops: ['RÁPIDO', 'DEVAGAR', 'ALTO'], emoji: '🐴' },
            { txt: 'O porco vive na', lacuna: 'CHIQUEIRO', ops: ['CHIQUEIRO', 'ESCOLA', 'FLORESTA'], emoji: '🐷' },
            { txt: 'O galo canta de', lacuna: 'MANHÃ', ops: ['MANHÃ', 'NOITE', 'TARDE'], emoji: '🐓' }
        ],
        rimas: {
            ancora: { texto: 'VACA', emoji: '🐄' },
            ops: [
                { texto: 'FACA', emoji: '🔪', ok: true },
                { texto: 'GALINHA', emoji: '🐔', ok: false },
                { texto: 'MACA', emoji: '🛏️', ok: true },
                { texto: 'PLACA', emoji: '🪧', ok: true },
                { texto: 'PORCO', emoji: '🐷', ok: false },
                { texto: 'CASACA', emoji: '🎽', ok: true }
            ]
        },
        aquec: {
            4: {
                inst: 'Quais começam com a mesma LETRA? Pinte com a mesma cor!',
                figs: [
                    { emoji: '🐄', nome: 'VACA', info: 'V' },
                    { emoji: '🍃', nome: 'VERDURA', info: 'V' },
                    { emoji: '🐔', nome: 'GALINHA', info: 'G' },
                    { emoji: '🌽', nome: 'GRÃO', info: 'G' },
                    { emoji: '🐴', nome: 'POTRO', info: 'P' },
                    { emoji: '🐷', nome: 'PORCO', info: 'P' }
                ]
            },
            5: {
                inst: 'Quais começam com a mesma SÍLABA? Circule os pares!',
                figs: [
                    { emoji: '🐄', nome: 'VACA', info: 'VA' },
                    { emoji: '🌿', nome: 'VARANDA', info: 'VA' },
                    { emoji: '🐔', nome: 'GALINHA', info: 'GA' },
                    { emoji: '🐓', nome: 'GALO', info: 'GA' },
                    { emoji: '🐴', nome: 'CAVALO', info: 'CA' },
                    { emoji: '🐑', nome: 'CARNEIRO', info: 'CA' }
                ]
            },
            6: {
                inst: 'Leia e bata palmas. Escreva o número de sílabas!',
                figs: [
                    { emoji: '🐄', nome: 'VACA', info: '2' },
                    { emoji: '🐷', nome: 'PORCO', info: '2' },
                    { emoji: '🐔', nome: 'GALINHA', info: '3' },
                    { emoji: '🐴', nome: 'CAVALO', info: '3' },
                    { emoji: '🐑', nome: 'OVELHA', info: '3' },
                    { emoji: '🐏', nome: 'CARNEIRO', info: '3' }
                ]
            }
        }
    },

    dinossauros: {
        emoji: '🦕',
        titulo: 'Mundo dos Dinossauros',
        intro: {
            4: '{n}, RUGIDO! Os dinos querem te ensinar as letras deles!',
            5: '{n}, paleontólogo das sílabas! Explore o mundo pré-histórico!',
            6: '{n}, cientista do Jurássico! Leia e escreva os nomes dos dinossauros!'
        },
        frase: {
            4: 'Rugiu com as letras como um T-Rex! 🦕',
            5: 'Paleontólogo das sílabas formado! 🦖',
            6: 'Dominou o mundo das palavras jurássicas! 🌋'
        },
        criativo: {
            4: 'Desenhe seu dinossauro favorito e escreva a letra inicial!',
            5: 'Desenhe uma cena pré-histórica e escreva os nomes!',
            6: 'Crie um museu de dinossauros e escreva os nomes das peças!'
        },
        palavras: [
            { texto: 'RAPTOR', emoji: '🦖', silabas: ['RAP', 'TOR'] },
            { texto: 'VULCÃO', emoji: '🌋', silabas: ['VUL', 'CÃO'] },
            { texto: 'FÓSSIL', emoji: '🦴', silabas: ['FÓS', 'SIL'] },
            { texto: 'OVO', emoji: '🥚', silabas: ['O', 'VO'] },
            { texto: 'MAMUTE', emoji: '🦣', silabas: ['MA', 'MU', 'TE'] },
            { texto: 'DIPLODOCO', emoji: '🦕', silabas: ['DI', 'PLO', 'DO', 'CO'] },
            { texto: 'TRICERATOPS', emoji: '🦏', silabas: ['TRI', 'CE', 'RA', 'TOPS'] },
            { texto: 'PTEROSSAURO', emoji: '🦅', silabas: ['PTE', 'ROS', 'SAU', 'RO'] }
        ],
        frases: [
            { txt: 'O dinossauro herbívoro come', lacuna: 'PLANTAS', ops: ['PLANTAS', 'CARNE', 'PEIXE'], emoji: '🦕' },
            { txt: 'O vulcão joga', lacuna: 'LAVA', ops: ['LAVA', 'ÁGUA', 'NEVE'], emoji: '🌋' },
            { txt: 'O fóssil ficou guardado na', lacuna: 'PEDRA', ops: ['PEDRA', 'ÁRVORE', 'NUVEM'], emoji: '🦴' },
            { txt: 'O raptor é um dinossauro muito', lacuna: 'VELOZ', ops: ['VELOZ', 'GORDO', 'QUIETO'], emoji: '🦖' },
            { txt: 'O pterossauro voava pelos', lacuna: 'CÉUS', ops: ['CÉUS', 'RIOS', 'MARES'], emoji: '🦅' }
        ],
        rimas: {
            ancora: { texto: 'RAPTOR', emoji: '🦖' },
            ops: [
                { texto: 'MOTOR', emoji: '⚙️', ok: true },
                { texto: 'FÓSSIL', emoji: '🦴', ok: false },
                { texto: 'MONITOR', emoji: '🖥️', ok: true },
                { texto: 'VULCÃO', emoji: '🌋', ok: false },
                { texto: 'FUROR', emoji: '💢', ok: true },
                { texto: 'OVO', emoji: '🥚', ok: false }
            ]
        },
        aquec: {
            4: {
                inst: 'Quais começam com a mesma LETRA? Pinte com a mesma cor!',
                figs: [
                    { emoji: '🦕', nome: 'DINO', info: 'D' },
                    { emoji: '🦴', nome: 'DENTE', info: 'D' },
                    { emoji: '🦖', nome: 'RAPTOR', info: 'R' },
                    { emoji: '🌿', nome: 'RAIZ', info: 'R' },
                    { emoji: '🌋', nome: 'VULCÃO', info: 'V' },
                    { emoji: '🥚', nome: 'VIDA', info: 'V' }
                ]
            },
            5: {
                inst: 'Quais começam com a mesma SÍLABA? Circule os pares!',
                figs: [
                    { emoji: '🦕', nome: 'DIPLODOCO', info: 'DI' },
                    { emoji: '🦴', nome: 'DINO', info: 'DI' },
                    { emoji: '🦖', nome: 'RAPTOR', info: 'RAP' },
                    { emoji: '🌿', nome: 'RAPTO', info: 'RAP' },
                    { emoji: '🌋', nome: 'VULCÃO', info: 'VUL' },
                    { emoji: '🥚', nome: 'VULTO', info: 'VUL' }
                ]
            },
            6: {
                inst: 'Leia e bata palmas. Escreva o número de sílabas!',
                figs: [
                    { emoji: '🦖', nome: 'RAPTOR', info: '2' },
                    { emoji: '🦴', nome: 'FÓSSIL', info: '2' },
                    { emoji: '🌋', nome: 'VULCÃO', info: '2' },
                    { emoji: '🥚', nome: 'OVO', info: '2' },
                    { emoji: '🦕', nome: 'DIPLODOCO', info: '4' },
                    { emoji: '🦣', nome: 'MAMUTE', info: '3' }
                ]
            }
        }
    },

    espaco: {
        emoji: '🚀',
        titulo: 'Espaço e Planetas',
        intro: {
            4: '{n}, 3, 2, 1... DECOLAR! Vamos descobrir as letras do universo!',
            5: '{n}, astronauta das sílabas! Sua missão espacial começa agora!',
            6: '{n}, cientista do cosmos! Leia e escreva os segredos do universo!'
        },
        frase: {
            4: 'Chegou às estrelas aprendendo as letras! ⭐',
            5: 'Astronauta das sílabas formado com louvor! 🚀',
            6: 'Conquistou o universo das palavras! 🌌'
        },
        criativo: {
            4: 'Desenhe seu planeta favorito e tente escrever a letra inicial!',
            5: 'Desenhe uma nave espacial e escreva o nome dos planetas ao redor!',
            6: 'Crie um mapa do universo e nomeie pelo menos 4 astros!'
        },
        palavras: [
            { texto: 'LUA', emoji: '🌙', silabas: ['LU', 'A'] },
            { texto: 'ESTRELA', emoji: '⭐', silabas: ['ES', 'TRE', 'LA'] },
            { texto: 'FOGUETE', emoji: '🚀', silabas: ['FO', 'GUE', 'TE'] },
            { texto: 'PLANETA', emoji: '🪐', silabas: ['PLA', 'NE', 'TA'] },
            { texto: 'COMETA', emoji: '☄️', silabas: ['CO', 'ME', 'TA'] },
            { texto: 'GALÁXIA', emoji: '🌌', silabas: ['GA', 'LÁ', 'XI', 'A'] },
            { texto: 'SATÉLITE', emoji: '🛸', silabas: ['SA', 'TÉ', 'LI', 'TE'] },
            { texto: 'ASTEROIDE', emoji: '🪨', silabas: ['AS', 'TE', 'ROI', 'DE'] }
        ],
        frases: [
            { txt: 'A lua brilha no céu à', lacuna: 'NOITE', ops: ['NOITE', 'MANHÃ', 'TARDE'], emoji: '🌙' },
            { txt: 'O foguete viaja pelo', lacuna: 'ESPAÇO', ops: ['ESPAÇO', 'MAR', 'CAMPO'], emoji: '🚀' },
            { txt: 'A estrela brilha no', lacuna: 'CÉU', ops: ['CÉU', 'CHÃO', 'RIO'], emoji: '⭐' },
            { txt: 'O astronauta usa um', lacuna: 'CAPACETE', ops: ['CAPACETE', 'CHAPÉU', 'BONÉ'], emoji: '👨‍🚀' },
            { txt: 'A galáxia tem bilhões de', lacuna: 'ESTRELAS', ops: ['ESTRELAS', 'PEDRAS', 'ÁRVORES'], emoji: '🌌' }
        ],
        rimas: {
            ancora: { texto: 'LUA', emoji: '🌙' },
            ops: [
                { texto: 'RUA', emoji: '🛣️', ok: true },
                { texto: 'FOGUETE', emoji: '🚀', ok: false },
                { texto: 'PUA', emoji: '🔵', ok: true },
                { texto: 'PLANETA', emoji: '🪐', ok: false },
                { texto: 'CRUA', emoji: '🥗', ok: true },
                { texto: 'ESTRELA', emoji: '⭐', ok: false }
            ]
        },
        aquec: {
            4: {
                inst: 'Quais começam com a mesma LETRA? Pinte com a mesma cor!',
                figs: [
                    { emoji: '🚀', nome: 'FOGUETE', info: 'F' },
                    { emoji: '🌕', nome: 'FASE', info: 'F' },
                    { emoji: '⭐', nome: 'ESTRELA', info: 'E' },
                    { emoji: '🛸', nome: 'ESPAÇO', info: 'E' },
                    { emoji: '🌙', nome: 'LUA', info: 'L' },
                    { emoji: '💫', nome: 'LUZ', info: 'L' }
                ]
            },
            5: {
                inst: 'Quais começam com a mesma SÍLABA? Circule os pares!',
                figs: [
                    { emoji: '🚀', nome: 'FOGUETE', info: 'FO' },
                    { emoji: '🌫️', nome: 'FORMA', info: 'FO' },
                    { emoji: '⭐', nome: 'ESTRELA', info: 'ES' },
                    { emoji: '🛸', nome: 'ESPAÇO', info: 'ES' },
                    { emoji: '🌙', nome: 'LUA', info: 'LU' },
                    { emoji: '💫', nome: 'LUZ', info: 'LU' }
                ]
            },
            6: {
                inst: 'Leia e bata palmas. Escreva o número de sílabas!',
                figs: [
                    { emoji: '🌙', nome: 'LUA', info: '2' },
                    { emoji: '⭐', nome: 'ESTRELA', info: '3' },
                    { emoji: '🚀', nome: 'FOGUETE', info: '3' },
                    { emoji: '🪐', nome: 'PLANETA', info: '3' },
                    { emoji: '☄️', nome: 'COMETA', info: '3' },
                    { emoji: '🌌', nome: 'GALÁXIA', info: '4' }
                ]
            }
        }
    },

    clima: {
        emoji: '⛅',
        titulo: 'Clima e Estações',
        intro: {
            4: '{n}, olha o tempo lá fora! Vamos descobrir as letras do clima?',
            5: '{n}, meteorologista das sílabas! Explore as quatro estações do ano!',
            6: '{n}, cientista do clima! Leia e escreva sobre o tempo!'
        },
        frase: {
            4: 'Brilhou como o sol aprendendo as letras! ☀️',
            5: 'Navegou pelas sílabas como o vento! 🌬️',
            6: 'Dominou a tempestade das palavras! ⛈️'
        },
        criativo: {
            4: 'Desenhe como está o tempo hoje e escreva a letra inicial!',
            5: 'Desenhe sua estação favorita e escreva o nome dela!',
            6: 'Crie um mapa do tempo com 4 situações climáticas e nomeie cada uma!'
        },
        palavras: [
            { texto: 'SOL', emoji: '☀️', silabas: ['SOL'] },
            { texto: 'CHUVA', emoji: '🌧️', silabas: ['CHU', 'VA'] },
            { texto: 'NUVEM', emoji: '☁️', silabas: ['NU', 'VEM'] },
            { texto: 'VENTO', emoji: '🌬️', silabas: ['VEN', 'TO'] },
            { texto: 'NEVE', emoji: '❄️', silabas: ['NE', 'VE'] },
            { texto: 'ARCO-ÍRIS', emoji: '🌈', silabas: ['AR', 'CO', 'Í', 'RIS'] },
            { texto: 'TROVOADA', emoji: '⛈️', silabas: ['TRO', 'VOA', 'DA'] },
            { texto: 'PRIMAVERA', emoji: '🌸', silabas: ['PRI', 'MA', 'VE', 'RA'] }
        ],
        frases: [
            { txt: 'No verão o sol brilha muito', lacuna: 'FORTE', ops: ['FORTE', 'FRACO', 'POUCO'], emoji: '☀️' },
            { txt: 'Na chuva preciso de um', lacuna: 'GUARDA-CHUVA', ops: ['GUARDA-CHUVA', 'BONÉ', 'ÓCULOS'], emoji: '🌧️' },
            { txt: 'No inverno faz muito', lacuna: 'FRIO', ops: ['FRIO', 'CALOR', 'VENTO'], emoji: '❄️' },
            { txt: 'O arco-íris aparece depois da', lacuna: 'CHUVA', ops: ['CHUVA', 'NEVE', 'GEADA'], emoji: '🌈' },
            { txt: 'Na primavera as flores', lacuna: 'FLORESCEM', ops: ['FLORESCEM', 'SECAM', 'CAEM'], emoji: '🌸' }
        ],
        rimas: {
            ancora: { texto: 'SOL', emoji: '☀️' },
            ops: [
                { texto: 'COL', emoji: '🥬', ok: true },
                { texto: 'CHUVA', emoji: '🌧️', ok: false },
                { texto: 'CARACOL', emoji: '🐌', ok: true },
                { texto: 'VENTO', emoji: '🌬️', ok: false },
                { texto: 'GIRASSOL', emoji: '🌻', ok: true },
                { texto: 'NEVE', emoji: '❄️', ok: false }
            ]
        },
        aquec: {
            4: {
                inst: 'Quais começam com a mesma LETRA? Pinte com a mesma cor!',
                figs: [
                    { emoji: '☀️', nome: 'SOL', info: 'S' },
                    { emoji: '❄️', nome: 'SERENO', info: 'S' },
                    { emoji: '🌧️', nome: 'CHUVA', info: 'C' },
                    { emoji: '☁️', nome: 'CALOR', info: 'C' },
                    { emoji: '🌬️', nome: 'VENTO', info: 'V' },
                    { emoji: '🌈', nome: 'VERÃO', info: 'V' }
                ]
            },
            5: {
                inst: 'Quais começam com a mesma SÍLABA? Circule os pares!',
                figs: [
                    { emoji: '☀️', nome: 'SOL', info: 'SO' },
                    { emoji: '🌸', nome: 'SOMBRA', info: 'SO' },
                    { emoji: '🌧️', nome: 'CHUVA', info: 'CHU' },
                    { emoji: '❄️', nome: 'CHUVISCO', info: 'CHU' },
                    { emoji: '🌬️', nome: 'VENTO', info: 'VEN' },
                    { emoji: '🌈', nome: 'VENTURA', info: 'VEN' }
                ]
            },
            6: {
                inst: 'Leia e bata palmas. Escreva o número de sílabas!',
                figs: [
                    { emoji: '☀️', nome: 'SOL', info: '1' },
                    { emoji: '🌧️', nome: 'CHUVA', info: '2' },
                    { emoji: '☁️', nome: 'NUVEM', info: '2' },
                    { emoji: '❄️', nome: 'NEVE', info: '2' },
                    { emoji: '🌈', nome: 'ARCO-ÍRIS', info: '4' },
                    { emoji: '🌸', nome: 'PRIMAVERA', info: '4' }
                ]
            }
        }
    },

    transportes: {
        emoji: '🚗',
        titulo: 'Meios de Transporte',
        intro: {
            4: '{n}, que frota incrível! Vamos descobrir as letras dos transportes?',
            5: '{n}, motorista das sílabas! Explore os meios de transporte!',
            6: '{n}, engenheiro das palavras! Leia e escreva sobre os transportes!'
        },
        frase: {
            4: 'Chegou ao destino aprendendo as letras! 🚗',
            5: 'Pilotou as sílabas com maestria! ✈️',
            6: 'Viagem pelas palavras completada com sucesso! 🚀'
        },
        criativo: {
            4: 'Desenhe seu veículo favorito e escreva a letra inicial!',
            5: 'Desenhe uma cena com vários veículos e escreva os nomes!',
            6: 'Crie um mapa de trajetos e nomeie todos os transportes usados!'
        },
        palavras: [
            { texto: 'CARRO', emoji: '🚗', silabas: ['CAR', 'RO'] },
            { texto: 'AVIÃO', emoji: '✈️', silabas: ['A', 'VI', 'ÃO'] },
            { texto: 'TREM', emoji: '🚂', silabas: ['TREM'] },
            { texto: 'BARCO', emoji: '⛵', silabas: ['BAR', 'CO'] },
            { texto: 'BICICLETA', emoji: '🚲', silabas: ['BI', 'CI', 'CLE', 'TA'] },
            { texto: 'HELICÓPTERO', emoji: '🚁', silabas: ['HE', 'LI', 'CÓP', 'TE', 'RO'] },
            { texto: 'ÔNIBUS', emoji: '🚌', silabas: ['Ô', 'NI', 'BUS'] },
            { texto: 'METRÔ', emoji: '🚇', silabas: ['ME', 'TRÔ'] }
        ],
        frases: [
            { txt: 'O avião voa no', lacuna: 'CÉU', ops: ['CÉU', 'MAR', 'CHÃO'], emoji: '✈️' },
            { txt: 'O trem anda sobre os', lacuna: 'TRILHOS', ops: ['TRILHOS', 'RIOS', 'CAMPOS'], emoji: '🚂' },
            { txt: 'O barco navega pelo', lacuna: 'MAR', ops: ['MAR', 'DESERTO', 'ESPAÇO'], emoji: '⛵' },
            { txt: 'A bicicleta tem duas', lacuna: 'RODAS', ops: ['RODAS', 'ASAS', 'PATAS'], emoji: '🚲' },
            { txt: 'O ônibus leva muitas', lacuna: 'PESSOAS', ops: ['PESSOAS', 'PEDRAS', 'ÁRVORES'], emoji: '🚌' }
        ],
        rimas: {
            ancora: { texto: 'TREM', emoji: '🚂' },
            ops: [
                { texto: 'ALÉM', emoji: '🌅', ok: true },
                { texto: 'AVIÃO', emoji: '✈️', ok: false },
                { texto: 'CONTÉM', emoji: '📦', ok: true },
                { texto: 'BARCO', emoji: '⛵', ok: false },
                { texto: 'NINGUÉM', emoji: '👤', ok: true },
                { texto: 'CARRO', emoji: '🚗', ok: false }
            ]
        },
        aquec: {
            4: {
                inst: 'Quais começam com a mesma LETRA? Pinte com a mesma cor!',
                figs: [
                    { emoji: '🚗', nome: 'CARRO', info: 'C' },
                    { emoji: '🚌', nome: 'CAMINHÃO', info: 'C' },
                    { emoji: '✈️', nome: 'AVIÃO', info: 'A' },
                    { emoji: '🚁', nome: 'ATERRISSAGEM', info: 'A' },
                    { emoji: '🚂', nome: 'TREM', info: 'T' },
                    { emoji: '🛸', nome: 'TÁXI', info: 'T' }
                ]
            },
            5: {
                inst: 'Quais começam com a mesma SÍLABA? Circule os pares!',
                figs: [
                    { emoji: '🚗', nome: 'CARRO', info: 'CA' },
                    { emoji: '🚌', nome: 'CAMINHÃO', info: 'CA' },
                    { emoji: '✈️', nome: 'AVIÃO', info: 'A' },
                    { emoji: '🚁', nome: 'HELICÓPTERO', info: 'HE' },
                    { emoji: '🚲', nome: 'BICICLETA', info: 'BI' },
                    { emoji: '⛵', nome: 'BARCO', info: 'BA' }
                ]
            },
            6: {
                inst: 'Leia e bata palmas. Escreva o número de sílabas!',
                figs: [
                    { emoji: '🚗', nome: 'CARRO', info: '2' },
                    { emoji: '✈️', nome: 'AVIÃO', info: '3' },
                    { emoji: '⛵', nome: 'BARCO', info: '2' },
                    { emoji: '🚲', nome: 'BICICLETA', info: '4' },
                    { emoji: '🚁', nome: 'HELICÓPTERO', info: '5' },
                    { emoji: '🚌', nome: 'ÔNIBUS', info: '3' }
                ]
            }
        }
    },

    frutas: {
        emoji: '🍎',
        titulo: 'Frutas e Alimentos',
        intro: {
            4: '{n}, que delícia! Vamos descobrir as letras das frutas mais gostosas?',
            5: '{n}, o mercado das sílabas está aberto! Explore as frutas!',
            6: '{n}, chef das palavras! Leia e escreva os nomes das frutas!'
        },
        frase: {
            4: 'Doce como uma fruta aprendendo as letras! 🍓',
            5: 'Cesta de sílabas completamente cheia! 🍎',
            6: 'Colheu todas as palavras com sucesso! 🏆'
        },
        criativo: {
            4: 'Desenhe sua fruta favorita bem colorida e escreva a letra inicial!',
            5: 'Desenhe uma cesta de frutas e escreva os nomes!',
            6: 'Crie um cardápio de sucos e escreva os ingredientes!'
        },
        palavras: [
            { texto: 'MAÇÃ', emoji: '🍎', silabas: ['MA', 'ÇÃ'] },
            { texto: 'BANANA', emoji: '🍌', silabas: ['BA', 'NA', 'NA'] },
            { texto: 'MORANGO', emoji: '🍓', silabas: ['MO', 'RAN', 'GO'] },
            { texto: 'ABACAXI', emoji: '🍍', silabas: ['A', 'BA', 'CA', 'XI'] },
            { texto: 'MELANCIA', emoji: '🍉', silabas: ['ME', 'LAN', 'CI', 'A'] },
            { texto: 'UVA', emoji: '🍇', silabas: ['U', 'VA'] },
            { texto: 'MANGA', emoji: '🥭', silabas: ['MAN', 'GA'] },
            { texto: 'LARANJA', emoji: '🍊', silabas: ['LA', 'RAN', 'JA'] }
        ],
        frases: [
            { txt: 'A banana tem casca', lacuna: 'AMARELA', ops: ['AMARELA', 'AZUL', 'VERDE'], emoji: '🍌' },
            { txt: 'O morango é da cor', lacuna: 'VERMELHA', ops: ['VERMELHA', 'VERDE', 'AZUL'], emoji: '🍓' },
            { txt: 'A melancia é doce e muito', lacuna: 'REFRESCANTE', ops: ['REFRESCANTE', 'QUENTE', 'SALGADA'], emoji: '🍉' },
            { txt: 'O abacaxi tem um gosto', lacuna: 'AZEDO', ops: ['AZEDO', 'SALGADO', 'AMARGO'], emoji: '🍍' },
            { txt: 'A uva pode ser preta ou', lacuna: 'VERDE', ops: ['VERDE', 'AZUL', 'ROSA'], emoji: '🍇' }
        ],
        rimas: {
            ancora: { texto: 'MELÃO', emoji: '🍈' },
            ops: [
                { texto: 'LIMÃO', emoji: '🍋', ok: true },
                { texto: 'MANGA', emoji: '🥭', ok: false },
                { texto: 'FEIJÃO', emoji: '🫘', ok: true },
                { texto: 'BALÃO', emoji: '🎈', ok: true },
                { texto: 'UVA', emoji: '🍇', ok: false },
                { texto: 'VERÃO', emoji: '☀️', ok: true }
            ]
        },
        aquec: {
            4: {
                inst: 'Quais começam com a mesma LETRA? Pinte com a mesma cor!',
                figs: [
                    { emoji: '🍌', nome: 'BANANA', info: 'B' },
                    { emoji: '🫐', nome: 'BLUEBERRY', info: 'B' },
                    { emoji: '🍎', nome: 'MAÇÃ', info: 'M' },
                    { emoji: '🥭', nome: 'MANGA', info: 'M' },
                    { emoji: '🍓', nome: 'MORANGO', info: 'M' },
                    { emoji: '🍈', nome: 'MELÃO', info: 'M' }
                ]
            },
            5: {
                inst: 'Quais começam com a mesma SÍLABA? Circule os pares!',
                figs: [
                    { emoji: '🍌', nome: 'BANANA', info: 'BA' },
                    { emoji: '🍒', nome: 'BAGAS', info: 'BA' },
                    { emoji: '🍎', nome: 'MAÇÃ', info: 'MA' },
                    { emoji: '🥭', nome: 'MANGA', info: 'MA' },
                    { emoji: '🍓', nome: 'MORANGO', info: 'MO' },
                    { emoji: '🍈', nome: 'MOLHO', info: 'MO' }
                ]
            },
            6: {
                inst: 'Leia e bata palmas. Escreva o número de sílabas!',
                figs: [
                    { emoji: '🍎', nome: 'MAÇÃ', info: '2' },
                    { emoji: '🍌', nome: 'BANANA', info: '3' },
                    { emoji: '🍓', nome: 'MORANGO', info: '3' },
                    { emoji: '🍍', nome: 'ABACAXI', info: '4' },
                    { emoji: '🍉', nome: 'MELANCIA', info: '4' },
                    { emoji: '🍇', nome: 'UVA', info: '2' }
                ]
            }
        }
    },

    circo: {
        emoji: '🎪',
        titulo: 'Circo e Diversão',
        intro: {
            4: '{n}, o circo chegou! Vamos descobrir as letras mágicas dos artistas!',
            5: '{n}, o show das sílabas vai começar! Tome seu lugar na pista!',
            6: '{n}, artista das palavras! Leia e escreva os segredos do circo!'
        },
        frase: {
            4: 'Fez mágica aprendendo as letras! 🎩',
            5: 'Um show completo de sílabas! 🎪',
            6: 'Aplausos ao campeão das palavras! 🎭'
        },
        criativo: {
            4: 'Desenhe um personagem do circo e escreva a letra inicial!',
            5: 'Desenhe seu número favorito do circo e escreva o nome!',
            6: 'Crie um cartaz do circo com os nomes de todos os artistas!'
        },
        palavras: [
            { texto: 'PALHAÇO', emoji: '🤡', silabas: ['PA', 'LHA', 'ÇO'] },
            { texto: 'MÁGICO', emoji: '🎩', silabas: ['MÁ', 'GI', 'CO'] },
            { texto: 'CIRCO', emoji: '🎪', silabas: ['CIR', 'CO'] },
            { texto: 'TRAPÉZIO', emoji: '🎭', silabas: ['TRA', 'PÉ', 'ZIO'] },
            { texto: 'ACROBATA', emoji: '🤸', silabas: ['A', 'CRO', 'BA', 'TA'] },
            { texto: 'LEÃO', emoji: '🦁', silabas: ['LE', 'ÃO'] },
            { texto: 'ELEFANTE', emoji: '🐘', silabas: ['E', 'LE', 'FAN', 'TE'] },
            { texto: 'MALABARISTA', emoji: '🎯', silabas: ['MA', 'LA', 'BA', 'RIS', 'TA'] }
        ],
        frases: [
            { txt: 'O palhaço faz as pessoas', lacuna: 'RIREM', ops: ['RIREM', 'CHORAREM', 'DORMIREM'], emoji: '🤡' },
            { txt: 'O mágico tira o coelho do', lacuna: 'CHAPÉU', ops: ['CHAPÉU', 'BOLSO', 'SAPATO'], emoji: '🎩' },
            { txt: 'O acrobata pula muito', lacuna: 'ALTO', ops: ['ALTO', 'BAIXO', 'DEVAGAR'], emoji: '🤸' },
            { txt: 'O leão fica dentro da', lacuna: 'JAULA', ops: ['JAULA', 'CAMA', 'BANHEIRA'], emoji: '🦁' },
            { txt: 'O malabarista joga as bolas pelo', lacuna: 'AR', ops: ['AR', 'CHÃO', 'MAR'], emoji: '🎯' }
        ],
        rimas: {
            ancora: { texto: 'CIRCO', emoji: '🎪' },
            ops: [
                { texto: 'PORCO', emoji: '🐷', ok: true },
                { texto: 'PALHAÇO', emoji: '🤡', ok: false },
                { texto: 'TORCO', emoji: '💪', ok: true },
                { texto: 'MÁGICO', emoji: '🎩', ok: false },
                { texto: 'CINCO', emoji: '5️⃣', ok: true },
                { texto: 'TRAPÉZIO', emoji: '🎭', ok: false }
            ]
        },
        aquec: {
            4: {
                inst: 'Quais começam com a mesma LETRA? Pinte com a mesma cor!',
                figs: [
                    { emoji: '🤡', nome: 'PALHAÇO', info: 'P' },
                    { emoji: '🎪', nome: 'PISTA', info: 'P' },
                    { emoji: '🎩', nome: 'MÁGICO', info: 'M' },
                    { emoji: '🎭', nome: 'MALABARES', info: 'M' },
                    { emoji: '🎠', nome: 'CARROSSEL', info: 'C' },
                    { emoji: '🎡', nome: 'CIRANDA', info: 'C' }
                ]
            },
            5: {
                inst: 'Quais começam com a mesma SÍLABA? Circule os pares!',
                figs: [
                    { emoji: '🤡', nome: 'PALHAÇO', info: 'PA' },
                    { emoji: '🎪', nome: 'PALHETA', info: 'PA' },
                    { emoji: '🎩', nome: 'MÁGICO', info: 'MÁ' },
                    { emoji: '🎭', nome: 'MÁSCARA', info: 'MÁ' },
                    { emoji: '🎠', nome: 'CARROSSEL', info: 'CA' },
                    { emoji: '🎡', nome: 'CAMBALHOTAS', info: 'CA' }
                ]
            },
            6: {
                inst: 'Leia e bata palmas. Escreva o número de sílabas!',
                figs: [
                    { emoji: '🤡', nome: 'PALHAÇO', info: '3' },
                    { emoji: '🎩', nome: 'MÁGICO', info: '3' },
                    { emoji: '🎪', nome: 'CIRCO', info: '2' },
                    { emoji: '🦁', nome: 'LEÃO', info: '2' },
                    { emoji: '🎭', nome: 'TRAPÉZIO', info: '3' },
                    { emoji: '🤸', nome: 'ACROBATA', info: '4' }
                ]
            }
        }
    },

    contos: {
        emoji: '🏰',
        titulo: 'Contos de Fada',
        intro: {
            4: '{n}, era uma vez... as letras mágicas dos contos! Vamos explorar?',
            5: '{n}, príncipe/princesa das sílabas! Seu reino encantado te espera!',
            6: '{n}, narrador dos contos! Leia e escreva as histórias mágicas!'
        },
        frase: {
            4: 'Viveu feliz para sempre com as letras! 🏰',
            5: 'O reino das sílabas é todo seu! 👑',
            6: 'Contou a história com maestria! 📖'
        },
        criativo: {
            4: 'Desenhe um personagem do seu conto favorito e escreva a letra inicial!',
            5: 'Desenhe uma cena mágica e escreva os nomes dos personagens!',
            6: 'Escreva o início de um conto de fada com pelo menos 2 personagens nomeados!'
        },
        palavras: [
            { texto: 'FADA', emoji: '🧚', silabas: ['FA', 'DA'] },
            { texto: 'PRÍNCIPE', emoji: '🤴', silabas: ['PRÍN', 'CI', 'PE'] },
            { texto: 'PRINCESA', emoji: '👸', silabas: ['PRIN', 'CE', 'SA'] },
            { texto: 'CASTELO', emoji: '🏰', silabas: ['CAS', 'TE', 'LO'] },
            { texto: 'DRAGÃO', emoji: '🐉', silabas: ['DRA', 'GÃO'] },
            { texto: 'BRUXO', emoji: '🧙', silabas: ['BRU', 'XO'] },
            { texto: 'UNICÓRNIO', emoji: '🦄', silabas: ['U', 'NI', 'CÓR', 'NIO'] },
            { texto: 'CAVALEIRO', emoji: '⚔️', silabas: ['CA', 'VA', 'LEI', 'RO'] }
        ],
        frases: [
            { txt: 'A fada tem uma varinha', lacuna: 'MÁGICA', ops: ['MÁGICA', 'PESADA', 'VELHA'], emoji: '🧚' },
            { txt: 'O dragão cospe', lacuna: 'FOGO', ops: ['FOGO', 'ÁGUA', 'LEITE'], emoji: '🐉' },
            { txt: 'O príncipe mora no grande', lacuna: 'CASTELO', ops: ['CASTELO', 'RANCHO', 'BARCO'], emoji: '🤴' },
            { txt: 'A princesa tem longos cabelos', lacuna: 'DOURADOS', ops: ['DOURADOS', 'AZUIS', 'CURTOS'], emoji: '👸' },
            { txt: 'O cavaleiro usa uma armadura de', lacuna: 'FERRO', ops: ['FERRO', 'OURO', 'PAPEL'], emoji: '⚔️' }
        ],
        rimas: {
            ancora: { texto: 'FADA', emoji: '🧚' },
            ops: [
                { texto: 'NADA', emoji: '🏊', ok: true },
                { texto: 'DRAGÃO', emoji: '🐉', ok: false },
                { texto: 'ESPADA', emoji: '⚔️', ok: true },
                { texto: 'CASTELO', emoji: '🏰', ok: false },
                { texto: 'ESCADA', emoji: '🪜', ok: true },
                { texto: 'BRUXO', emoji: '🧙', ok: false }
            ]
        },
        aquec: {
            4: {
                inst: 'Quais começam com a mesma LETRA? Pinte com a mesma cor!',
                figs: [
                    { emoji: '🧚', nome: 'FADA', info: 'F' },
                    { emoji: '🌸', nome: 'FLOR', info: 'F' },
                    { emoji: '🤴', nome: 'PRÍNCIPE', info: 'P' },
                    { emoji: '👸', nome: 'PRINCESA', info: 'P' },
                    { emoji: '🏰', nome: 'CASTELO', info: 'C' },
                    { emoji: '⚔️', nome: 'CAVALEIRO', info: 'C' }
                ]
            },
            5: {
                inst: 'Quais começam com a mesma SÍLABA? Circule os pares!',
                figs: [
                    { emoji: '🧚', nome: 'FADA', info: 'FA' },
                    { emoji: '🌸', nome: 'FATO', info: 'FA' },
                    { emoji: '🤴', nome: 'PRÍNCIPE', info: 'PRÍN' },
                    { emoji: '👸', nome: 'PRINCESA', info: 'PRIN' },
                    { emoji: '🏰', nome: 'CASTELO', info: 'CA' },
                    { emoji: '⚔️', nome: 'CAVALEIRO', info: 'CA' }
                ]
            },
            6: {
                inst: 'Leia e bata palmas. Escreva o número de sílabas!',
                figs: [
                    { emoji: '🧚', nome: 'FADA', info: '2' },
                    { emoji: '🐉', nome: 'DRAGÃO', info: '2' },
                    { emoji: '🏰', nome: 'CASTELO', info: '3' },
                    { emoji: '🦄', nome: 'UNICÓRNIO', info: '4' },
                    { emoji: '🧙', nome: 'BRUXO', info: '2' },
                    { emoji: '👸', nome: 'PRINCESA', info: '3' }
                ]
            }
        }
    },

    instrumentos: {
        emoji: '🎸',
        titulo: 'Instrumentos Musicais',
        intro: {
            4: '{n}, a banda chegou! Vamos descobrir as letras dos instrumentos?',
            5: '{n}, músico das sílabas! Componha sua sinfonia de letras!',
            6: '{n}, maestro das palavras! Leia e escreva os instrumentos da orquestra!'
        },
        frase: {
            4: 'Tocou as letras como um músico de verdade! 🎵',
            5: 'Compôs uma sinfonia de sílabas! 🎶',
            6: 'Maestro das palavras, bravo! 🎼'
        },
        criativo: {
            4: 'Desenhe seu instrumento favorito e escreva a letra inicial!',
            5: 'Desenhe uma banda e escreva os nomes dos instrumentos!',
            6: 'Crie um cartaz de show e escreva os nomes de todos os instrumentos da banda!'
        },
        palavras: [
            { texto: 'VIOLÃO', emoji: '🎸', silabas: ['VI', 'O', 'LÃO'] },
            { texto: 'PIANO', emoji: '🎹', silabas: ['PI', 'A', 'NO'] },
            { texto: 'FLAUTA', emoji: '🪈', silabas: ['FLAU', 'TA'] },
            { texto: 'TAMBOR', emoji: '🥁', silabas: ['TAM', 'BOR'] },
            { texto: 'VIOLINO', emoji: '🎻', silabas: ['VI', 'O', 'LI', 'NO'] },
            { texto: 'SAXOFONE', emoji: '🎷', silabas: ['SA', 'XO', 'FO', 'NE'] },
            { texto: 'TROMBETA', emoji: '🎺', silabas: ['TROM', 'BE', 'TA'] },
            { texto: 'CAVAQUINHO', emoji: '🪕', silabas: ['CA', 'VA', 'QUI', 'NHO'] }
        ],
        frases: [
            { txt: 'O violão tem seis', lacuna: 'CORDAS', ops: ['CORDAS', 'TECLAS', 'PELES'], emoji: '🎸' },
            { txt: 'O tambor faz muito', lacuna: 'BARULHO', ops: ['BARULHO', 'SILÊNCIO', 'CHEIRO'], emoji: '🥁' },
            { txt: 'A flauta é tocada com a', lacuna: 'BOCA', ops: ['BOCA', 'MÃO', 'PÉ'], emoji: '🪈' },
            { txt: 'O piano tem muitas', lacuna: 'TECLAS', ops: ['TECLAS', 'CORDAS', 'BAQUETAS'], emoji: '🎹' },
            { txt: 'O violino é tocado com um', lacuna: 'ARCO', ops: ['ARCO', 'MARTELO', 'GARFO'], emoji: '🎻' }
        ],
        rimas: {
            ancora: { texto: 'TAMBOR', emoji: '🥁' },
            ops: [
                { texto: 'MOTOR', emoji: '⚙️', ok: true },
                { texto: 'FLAUTA', emoji: '🪈', ok: false },
                { texto: 'AMOR', emoji: '❤️', ok: true },
                { texto: 'VIOLÃO', emoji: '🎸', ok: false },
                { texto: 'COR', emoji: '🎨', ok: true },
                { texto: 'PIANO', emoji: '🎹', ok: false }
            ]
        },
        aquec: {
            4: {
                inst: 'Quais começam com a mesma LETRA? Pinte com a mesma cor!',
                figs: [
                    { emoji: '🎸', nome: 'VIOLÃO', info: 'V' },
                    { emoji: '🎻', nome: 'VIOLINO', info: 'V' },
                    { emoji: '🎹', nome: 'PIANO', info: 'P' },
                    { emoji: '🥁', nome: 'PANDEIRO', info: 'P' },
                    { emoji: '🪈', nome: 'FLAUTA', info: 'F' },
                    { emoji: '🎼', nome: 'FANFARRA', info: 'F' }
                ]
            },
            5: {
                inst: 'Quais começam com a mesma SÍLABA? Circule os pares!',
                figs: [
                    { emoji: '🎸', nome: 'VIOLÃO', info: 'VI' },
                    { emoji: '🎻', nome: 'VIOLINO', info: 'VI' },
                    { emoji: '🎹', nome: 'PIANO', info: 'PI' },
                    { emoji: '🥁', nome: 'PANDEIRO', info: 'PAN' },
                    { emoji: '🪈', nome: 'FLAUTA', info: 'FLAU' },
                    { emoji: '🎼', nome: 'FADINHO', info: 'FA' }
                ]
            },
            6: {
                inst: 'Leia e bata palmas. Escreva o número de sílabas!',
                figs: [
                    { emoji: '🎸', nome: 'VIOLÃO', info: '3' },
                    { emoji: '🎹', nome: 'PIANO', info: '3' },
                    { emoji: '🪈', nome: 'FLAUTA', info: '2' },
                    { emoji: '🥁', nome: 'TAMBOR', info: '2' },
                    { emoji: '🎻', nome: 'VIOLINO', info: '4' },
                    { emoji: '🎷', nome: 'SAXOFONE', info: '4' }
                ]
            }
        }
    },

    esportes: {
    emoji: '⚽',
    titulo: 'Esportes',
    intro: {
        4: '{n}, que atleta incrível! Vamos descobrir as letras dos esportes?',
        5: '{n}, campeão das sílabas! Treine com as letras!',
        6: '{n}, técnico das palavras! Leia e escreva sobre os esportes!'
    },
    frase: {
        4: 'Campeão aprendendo as letras! 🏆',
        5: 'Gol de sílabas marcado! ⚽',
        6: 'Medalha de ouro nas palavras! 🥇'
    },
    criativo: {
        4: 'Desenhe praticando seu esporte favorito e escreva a letra inicial!',
        5: 'Desenhe um atleta no seu esporte e escreva o nome do esporte!',
        6: 'Crie um pódio olímpico e escreva os nomes dos esportes e dos campeões!'
    },
    palavras: [
        { texto: 'BOLA', emoji: '⚽', silabas: ['BO', 'LA'] },
        { texto: 'TÊNIS', emoji: '🎾', silabas: ['TÊ', 'NIS'] },
        { texto: 'NATAÇÃO', emoji: '🏊‍♂️', silabas: ['NA', 'TA', 'ÇÃO'] },
        { texto: 'FUTEBOL', emoji: '⚽', silabas: ['FU', 'TE', 'BOL'] },
        { texto: 'BASQUETE', emoji: '🏀', silabas: ['BAS', 'QUE', 'TE'] },
        { texto: 'VÔLEI', emoji: '🏐', silabas: ['VÔ', 'LEI'] },
        { texto: 'GINÁSTICA', emoji: '🤸', silabas: ['GI', 'NÁS', 'TI', 'CA'] },
        { texto: 'JUDÔ', emoji: '🥋', silabas: ['JU', 'DÔ'] }
    ],
    frases: [
        { txt: 'O jogador chuta a', lacuna: 'BOLA', ops: ['BOLA', 'PEDRA', 'ÁRVORE'], emoji: '⚽' },
        { txt: 'O nadador treina na', lacuna: 'PISCINA', ops: ['PISCINA', 'ESCOLA', 'CIDADE'], emoji: '🏊‍♂️' },
        { txt: 'O tenista usa uma', lacuna: 'RAQUETE', ops: ['RAQUETE', 'ESPADA', 'FLAUTA'], emoji: '🎾' },
        { txt: 'O corredor usa tênis nos', lacuna: 'PÉS', ops: ['PÉS', 'BRAÇOS', 'OLHOS'], emoji: '🏃' },
        { txt: 'No basquete a bola entra pela', lacuna: 'CESTA', ops: ['CESTA', 'JANELA', 'PORTA'], emoji: '🏀' }
    ],
    rimas: {
        ancora: { texto: 'BOLA', emoji: '⚽' },
        ops: [
            { texto: 'ESCOLA', emoji: '🏫', ok: true },
            { texto: 'TÊNIS', emoji: '🎾', ok: false },
            { texto: 'COLA', emoji: '🖊️', ok: true },
            { texto: 'FUTEBOL', emoji: '⚽', ok: false },
            { texto: 'VIOLA', emoji: '🎸', ok: true },
            { texto: 'JUDÔ', emoji: '🥋', ok: false }
        ]
    },
    aquec: {
        4: {
            inst: 'Quais começam com a mesma LETRA? Pinte com a mesma cor!',
            figs: [
                { emoji: '⚽', nome: 'BOLA', info: 'B' },
                { emoji: '🏀', nome: 'BASQUETE', info: 'B' },
                { emoji: '🎾', nome: 'TÊNIS', info: 'T' },
                { emoji: '🏆', nome: 'TROFÉU', info: 'T' },
                { emoji: '🏊‍♂️', nome: 'NATAÇÃO', info: 'N' },
                { emoji: '🏊‍♂️', nome: 'NADO', info: 'N' }
            ]
        },
        5: {
            inst: 'Quais começam com a mesma SÍLABA? Circule os pares!',
            figs: [
                { emoji: '⚽', nome: 'FUTEBOL', info: 'FU' },
                { emoji: '🏃', nome: 'FUTEBOLISTA', info: 'FU' },
                { emoji: '🏊‍♂️', nome: 'NATAÇÃO', info: 'NA' },
                { emoji: '🏊‍♂️', nome: 'NADO', info: 'NA' },
                { emoji: '🏀', nome: 'BASQUETE', info: 'BA' },
                { emoji: '⚾', nome: 'BASEBOL', info: 'BA' }
            ]
        },
        6: {
            inst: 'Leia e bata palmas. Escreva o número de sílabas!',
            figs: [
                { emoji: '⚽', nome: 'BOLA', info: '2' },
                { emoji: '🎾', nome: 'TÊNIS', info: '2' },
                { emoji: '🏊‍♂️', nome: 'NATAÇÃO', info: '3' },
                { emoji: '⚽', nome: 'FUTEBOL', info: '3' },
                { emoji: '🏀', nome: 'BASQUETE', info: '3' },
                { emoji: '🤸', nome: 'GINÁSTICA', info: '4' }
            ]
        }
    }
},

    profissoes: {
        emoji: '👩‍🔬',
        titulo: 'Profissões',
        intro: {
            4: '{n}, que turma incrível! Vamos descobrir as letras das profissões?',
            5: '{n}, futuro profissional das sílabas! Explore as profissões!',
            6: '{n}, cidadão das palavras! Leia e escreva sobre as profissões!'
        },
        frase: {
            4: 'Descobriu as letras das profissões! 👷',
            5: 'Formado nas sílabas profissionais! 🎓',
            6: 'Perito das palavras profissionais! 💼'
        },
        criativo: {
            4: 'Desenhe o que você quer ser quando crescer e escreva a letra inicial!',
            5: 'Desenhe a profissão dos seus sonhos e escreva o nome!',
            6: 'Escreva pelo menos 3 frases sobre o que você quer ser quando crescer!'
        },
        palavras: [
            { texto: 'MÉDICO', emoji: '👨‍⚕️', silabas: ['MÉ', 'DI', 'CO'] },
            { texto: 'BOMBEIRO', emoji: '🚒', silabas: ['BOM', 'BEI', 'RO'] },
            { texto: 'POLICIAL', emoji: '👮', silabas: ['PO', 'LI', 'CI', 'AL'] },
            { texto: 'PROFESSOR', emoji: '👨‍🏫', silabas: ['PRO', 'FES', 'SOR'] },
            { texto: 'DENTISTA', emoji: '🦷', silabas: ['DEN', 'TIS', 'TA'] },
            { texto: 'ENGENHEIRO', emoji: '👷', silabas: ['EN', 'GEN', 'HEI', 'RO'] },
            { texto: 'PILOTO', emoji: '✈️', silabas: ['PI', 'LO', 'TO'] },
            { texto: 'VETERINÁRIO', emoji: '🐾', silabas: ['VE', 'TE', 'RI', 'NÁ', 'RIO'] }
        ],
        frases: [
            { txt: 'O médico cuida da nossa', lacuna: 'SAÚDE', ops: ['SAÚDE', 'CASA', 'ROUPA'], emoji: '👨‍⚕️' },
            { txt: 'O bombeiro apaga o', lacuna: 'FOGO', ops: ['FOGO', 'LIXO', 'PAPEL'], emoji: '🚒' },
            { txt: 'O professor nos ensina na', lacuna: 'ESCOLA', ops: ['ESCOLA', 'PRAIA', 'FLORESTA'], emoji: '👨‍🏫' },
            { txt: 'O piloto voa de', lacuna: 'AVIÃO', ops: ['AVIÃO', 'BARCO', 'TREM'], emoji: '✈️' },
            { txt: 'O dentista cuida dos nossos', lacuna: 'DENTES', ops: ['DENTES', 'CABELOS', 'OLHOS'], emoji: '🦷' }
        ],
        rimas: {
            ancora: { texto: 'MÉDICO', emoji: '👨‍⚕️' },
            ops: [
                { texto: 'FÍSICO', emoji: '🏋️', ok: true },
                { texto: 'BOMBEIRO', emoji: '🚒', ok: false },
                { texto: 'CÔMICO', emoji: '🤡', ok: true },
                { texto: 'POLICIAL', emoji: '👮', ok: false },
                { texto: 'QUÍMICO', emoji: '🧪', ok: true },
                { texto: 'DENTISTA', emoji: '🦷', ok: false }
            ]
        },
        aquec: {
            4: {
                inst: 'Quais começam com a mesma LETRA? Pinte com a mesma cor!',
                figs: [
                    { emoji: '👨‍⚕️', nome: 'MÉDICO', info: 'M' },
                    { emoji: '👩‍🍳', nome: 'MERENDEIRA', info: 'M' },
                    { emoji: '🚒', nome: 'BOMBEIRO', info: 'B' },
                    { emoji: '🚌', nome: 'BARQUEIRO', info: 'B' },
                    { emoji: '👮', nome: 'POLICIAL', info: 'P' },
                    { emoji: '✈️', nome: 'PILOTO', info: 'P' }
                ]
            },
            5: {
                inst: 'Quais começam com a mesma SÍLABA? Circule os pares!',
                figs: [
                    { emoji: '👨‍⚕️', nome: 'MÉDICO', info: 'MÉ' },
                    { emoji: '👩‍🍳', nome: 'MERENDA', info: 'ME' },
                    { emoji: '🚒', nome: 'BOMBEIRO', info: 'BOM' },
                    { emoji: '🏋️', nome: 'BOMBA', info: 'BOM' },
                    { emoji: '👮', nome: 'POLICIAL', info: 'PO' },
                    { emoji: '✈️', nome: 'POMBA', info: 'PO' }
                ]
            },
            6: {
                inst: 'Leia e bata palmas. Escreva o número de sílabas!',
                figs: [
                    { emoji: '👨‍⚕️', nome: 'MÉDICO', info: '3' },
                    { emoji: '🚒', nome: 'BOMBEIRO', info: '3' },
                    { emoji: '👮', nome: 'POLICIAL', info: '4' },
                    { emoji: '🦷', nome: 'DENTISTA', info: '3' },
                    { emoji: '👷', nome: 'ENGENHEIRO', info: '4' },
                    { emoji: '✈️', nome: 'PILOTO', info: '3' }
                ]
            }
        }
    }
};

// ===== GERADORES DE EXERCÍCIOS =====
const Exercicios = {
    // Aquecimento (VERSÃO CORRIGIDA - GRID 3 COLUNAS)
    aquec(d, idade) {
        try {
            const a = d.aquec?.[idade];
            
            // Se não existir aquecimento para esta idade, criar um genérico
            if (!a?.figs || a.figs.length === 0) {
                return this.criarAquecimentoGenerico(d, idade);
            }
            
            // Grid com 3 colunas para melhor espaçamento
            let html = '<div style="display:grid; grid-template-columns:repeat(3,1fr); gap:15px; padding:10px;">';
            a.figs.forEach(f => {
                html += `<div style="display:flex; flex-direction:column; align-items:center; text-align:center; background:rgba(255,255,255,0.5); padding:10px; border-radius:12px;">
                    <div style="font-size:48px; margin-bottom:5px;">${f.emoji || '📦'}</div>
                    <div style="font-size:12px; font-weight:bold; color:#1d4ed8; margin-bottom:3px;">${Utils.sanitizar(f.nome || '')}</div>
                    <div style="background:#3b82f6; color:white; padding:2px 8px; border-radius:12px; font-size:12px; font-weight:bold;">${Utils.sanitizar(f.info || '')}</div>
                </div>`;
            });
            html += '</div>';
            
            // Espaço para escrever (UMA LINHA, sem texto "Escreva aqui")
            html += `<div style="margin-top:15px; border-bottom:3px solid #f59e0b; width:100%; height:40px;"></div>`;

            return { 
                inst: a.inst || (idade === 4 ? 'Observe as figuras. Quais têm a mesma letra inicial?' : 
                                 idade === 5 ? 'Observe as figuras. Quais têm a mesma sílaba inicial?' : 
                                 'Bata palmas para cada sílaba e escreva o número:'), 
                html 
            };
            
        } catch (error) {
            console.error('Erro no aquecimento:', error);
            return this.criarAquecimentoGenerico(d, idade);
        }
    },

    // Método auxiliar ÚNICO para aquecimento genérico
    criarAquecimentoGenerico(d, idade) {
        const palavras = (d.palavras || []).slice(0, 6);
        if (palavras.length === 0) {
            return { 
                inst: 'Aquecimento cerebral', 
                html: '<div style="padding:20px; text-align:center;">🌟 Hora de aquecer!</div>' 
            };
        }
        
        // Grid com 3 colunas (MESMO padrão)
        let html = '<div style="display:grid; grid-template-columns:repeat(3,1fr); gap:15px; padding:10px;">';
        palavras.forEach((p) => {
            const info = idade === 4 ? (p.texto?.[0] || '?') : 
                         idade === 5 ? (p.silabas?.[0] || p.texto?.substring(0,2) || '??') : 
                         (p.silabas?.length.toString() || '?');
            
            html += `<div style="display:flex; flex-direction:column; align-items:center; text-align:center; background:rgba(255,255,255,0.5); padding:10px; border-radius:12px;">
                <div style="font-size:48px; margin-bottom:5px;">${p.emoji || '📦'}</div>
                <div style="font-size:12px; font-weight:bold; color:#1d4ed8; margin-bottom:3px;">${Utils.sanitizar(p.texto || '')}</div>
                <div style="background:#3b82f6; color:white; padding:2px 8px; border-radius:12px; font-size:12px; font-weight:bold;">${info}</div>
            </div>`;
        });
        html += '</div>';
        
        // Espaço para escrever (UMA LINHA)
        html += `<div style="margin-top:15px; border-bottom:3px solid #f59e0b; width:100%; height:40px;"></div>`;
        
        return { 
            inst: idade === 4 ? 'Observe as figuras. Quais começam com a mesma letra?' : 
                  idade === 5 ? 'Observe as figuras. Quais começam com a mesma sílaba?' : 
                  'Bata palmas para cada figura e escreva o número de sílabas:', 
            html 
        };
    },

    // Circule a letra inicial (VERSÃO CORRIGIDA - SEM RESPOSTA EXPLÍCITA)
    circuleLetra(d) {
        try {
            const itens = Utils.shuffle(d.palavras || []).slice(0, 3);
            if (itens.length === 0) {
                return this.criarCirculeLetraSimples(d);
            }
            
            const abc = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('');
            let html = '<div class="circule-wrap">';

            itens.forEach(it => {
                if (!it.texto) return;
                
                const correta = it.texto[0];
                // Pegar 4 letras aleatórias DIFERENTES da correta
                const outrasLetras = [];
                while (outrasLetras.length < 4) {
                    const letra = abc[Math.floor(Math.random() * abc.length)];
                    if (letra !== correta && !outrasLetras.includes(letra)) {
                        outrasLetras.push(letra);
                    }
                }
                
                // Embaralhar a correta com as outras
                const opcoes = Utils.shuffle([correta, ...outrasLetras]);

                html += `<div class="circule-row">
                    <span style="font-size:22px">${it.emoji || '📦'}</span>
                    <span class="circule-alvo">${Utils.sanitizar(it.texto)}</span>
                    <span class="circule-seta">→</span>`;
                
                opcoes.forEach(l => {
                    html += `<div class="letra-box">${l}</div>`;
                });
                html += '</div>';
            });
            
            html += '</div>';
            return { inst: 'Circule a letra com que cada palavra começa:', html };
            
        } catch (error) {
            console.error('Erro no circuleLetra:', error);
            return this.criarCirculeLetraSimples(d);
        }
    },

    // Ligue figura ao nome (VERSÃO CORRIGIDA - SEM TRAÇOS POLUÍDOS)
    ligar(d, n = 3) {
        try {
            // Garantir que temos palavras suficientes
            const todasPalavras = d.palavras || [];
            if (todasPalavras.length < n) {
                return this.criarLigarFallback(d);
            }
            
            // Selecionar palavras aleatórias
            const itens = Utils.shuffle([...todasPalavras]).slice(0, n);
            
            // Criar lista de nomes EMBARALHADA
            const nomes = Utils.shuffle(itens.map(i => i.texto));
            const emojis = itens.map(i => i.emoji);
            
            let html = `<div style="display:flex; justify-content:space-between; width:100%;">`;
            
            // Coluna esquerda (figuras)
            html += `<div style="display:flex; flex-direction:column; gap:15px;">`;
            emojis.forEach(emoji => {
                html += `<div style="font-size:32px; text-align:center;">${emoji || '📦'}</div>`;
            });
            html += `</div>`;
            
            // Espaço central (APENAS UMA LINHA PONTEILHADA)
            html += `<div style="display:flex; flex-direction:column; gap:22px; width:40px;">`;
            itens.forEach(() => {
                html += `<div style="border-bottom:2px dashed #f59e0b; width:40px; height:2px; margin:15px 0;"></div>`;
            });
            html += `</div>`;
            
            // Coluna direita (nomes embaralhados)
            html += `<div style="display:flex; flex-direction:column; gap:10px;">`;
            nomes.forEach(nome => {
                html += `<div style="background:#fef3c7; padding:6px 12px; border-radius:8px; font-weight:bold; font-size:14px; text-align:center;">${Utils.sanitizar(nome)}</div>`;
            });
            html += `</div>`;
            
            html += `</div>`;
            
            return { inst: 'Ligue cada figura ao seu nome (desenhe uma linha):', html };
            
        } catch (error) {
            console.error('Erro no ligar:', error);
            return this.criarLigarFallback(d);
        }
    },

    // Sílaba faltante
    silabaFaltante(d) {
        try {
            const itens = Utils.shuffle((d.palavras || []).filter(x => (x.silabas?.length || 0) >= 2)).slice(0, 3);
            let html = '<div class="sf-wrap">';

            itens.forEach(it => {
                const fi = Math.floor(Math.random() * it.silabas.length);
                html += `<div class="sf-bloco">`;
                it.silabas.forEach((s, i) => {
                    html += i === fi
                        ? `<span class="sf-vazio">&nbsp;&nbsp;&nbsp;</span>`
                        : `<span class="sf-sil">${Utils.sanitizar(s)}</span>`;
                });
                html += `<span class="sf-ico">${it.emoji || '📦'}</span></div>`;
            });
            html += '</div>';
            return { inst: 'Escreva a sílaba que está faltando em cada palavra:', html };
        } catch {
            return { inst: 'Complete com a sílaba', html: '' };
        }
    },

    // Rima (VERSÃO CORRIGIDA - COM CONTROLE POR IDADE)
// Rima (VERSÃO CORRIGIDA - COM TEXTO SÓ PARA 4 ANOS)
rima(d, idade) {
    try {
        const r = d.rimas;
        if (!r?.ancora) return { inst: 'Rimas', html: '' };

        // Pegar 6 opções (embaralhadas)
        const todasOps = Utils.shuffle(r.ops || []);
        const ops = todasOps.slice(0, 6);
        
        let html = `<div style="display:flex; flex-direction:column; gap:10px;">`;
        
        // Palavra âncora
        html += `<div style="display:flex; align-items:center; gap:10px; margin-bottom:5px;">
            <div style="background:#f59e0b; color:white; padding:5px 12px; border-radius:20px; font-weight:bold;">${r.ancora.emoji || '📦'} ${Utils.sanitizar(r.ancora.texto || '')}</div>
            <span style="color:#f59e0b; font-size:18px;">→</span>
            <span style="font-size:14px; color:#92400e;">Qual palavra rima?</span>
        </div>`;
        
        // Opções em grid de 3 colunas
        html += `<div style="display:grid; grid-template-columns:repeat(3,1fr); gap:15px; margin-top:10px;">`;
        ops.forEach(op => {
            html += `<div style="display:flex; flex-direction:column; align-items:center; text-align:center; background:white; padding:10px; border-radius:12px; border:1px solid #fcd34d;">`;
            
            // Emoji (sempre aparece)
            html += `<span style="font-size:42px; margin-bottom:5px;">${op.emoji || '📦'}</span>`;
            
            // Nome da figura - aparece APENAS para 4 anos
            if (idade === 4) {
                html += `<span style="font-size:11px; font-weight:bold; color:#92400e; background:#fef3c7; padding:2px 8px; border-radius:12px;">${Utils.sanitizar(op.texto || '')}</span>`;
            }
            
            html += `</div>`;
        });
        html += `</div>`;
        
        // Linha para escrever a resposta (sempre visível)
        html += `<div style="margin-top:15px; border-bottom:3px solid #f59e0b; width:100%; height:40px;"></div>`;
        
        html += `</div>`;
        
        return { inst: `Circule as figuras que rimam com "${Utils.sanitizar(r.ancora.texto || '')}":`, html };
        
    } catch (error) {
        console.error('Erro no rima:', error);
        return { inst: 'Circule as rimas', html: '' };
    }
},
    // Monte a palavra
    montePalavra(d) {
        try {
            const candidatas = (d.palavras || []).filter(x => (x.silabas?.length || 0) >= 2 && x.silabas.length <= 4);
            if (!candidatas.length) return { inst: 'Monte a palavra', html: '' };

            const it = Utils.pick(candidatas);
            const silabas_emb = Utils.shuffle([...it.silabas]);

            let html = '<div class="monte-wrap">';
            silabas_emb.forEach((s, i) => {
                html += `<span class="peca">${Utils.sanitizar(s)}</span>`;
                if (i < silabas_emb.length - 1) html += `<span class="op-sinal">+</span>`;
            });
            html += `<span class="op-sinal">=</span>
                     <span class="op-result"></span>
                     <span style="font-size:18px;margin-left:3px">${it.emoji || '📦'}</span>
                     </div>`;
            return { inst: 'As sílabas estão embaralhadas! Escreva a palavra correta:', html };
        } catch {
            return { inst: 'Monte a palavra', html: '' };
        }
    },

    // Grade sem legenda
    grade(d, n = 4) {
        try {
            const itens = Utils.shuffle(d.palavras || []).slice(0, n);
            let html = '<div class="grade-wrap">';

            itens.forEach(it => {
                const tamanho = it.texto?.length || 4;
                let q = '';
                for (let i = 0; i < tamanho; i++) q += '<div class="quadrado"></div>';

                html += `<div class="grade-item">
                    <div class="grade-emoji">${it.emoji || '📦'}</div>
                    <div class="grade-quadrados">${q}</div>
                </div>`;
            });
            html += '</div>';
            return { inst: 'Escreva o nome de cada figura nas casinhas — uma letra em cada:', html };
        } catch {
            return { inst: 'Escreva o nome', html: '' };
        }
    },

    // Complete a palavra (letras faltando)
    completePalavra(d, n = 3) {
        try {
            const itens = Utils.shuffle(d.palavras || []).slice(0, n);
            const vogais = new Set(['A', 'E', 'I', 'O', 'U', 'Á', 'É', 'Í', 'Ó', 'Ú', 'Ã', 'Õ', 'Â', 'Ê', 'Ô', 'À']);
            let html = '<div class="complete-wrap">';

            itens.forEach(it => {
                if (!it.texto) return;
                const letras = it.texto.split('');
                const esconder = letras.map((l, i) => {
                    if (i === 0) return false;
                    return vogais.has(l.toUpperCase());
                });

                const algumEscondido = esconder.some(Boolean);
                if (!algumEscondido) {
                    esconder.forEach((_, i) => { if (i > 0 && i % 2 === 0) esconder[i] = true; });
                }

                html += `<div class="complete-item">
                    <div class="ci-emoji">${it.emoji || '📦'}</div>
                    <div class="ci-letras">`;
                letras.forEach((l, i) => {
                    html += esconder[i]
                        ? '<div class="ci-letra vazia"></div>'
                        : `<div class="ci-letra dada">${l}</div>`;
                });
                html += '</div></div>';
            });
            
            // Espaço para escrever no final
            html += `<div style="margin-top:20px; border-bottom:3px solid #f59e0b; width:100%; height:40px;"></div>`;
            
            html += '</div>';
            return { inst: 'Escreva as letras que faltam para completar cada palavra:', html };
        } catch {
            return { inst: 'Complete as palavras', html: '' };
        }
    },

    // Ordena as letras
    ordenaLetras(d, n = 3) {
        try {
            const itens = Utils.shuffle((d.palavras || []).filter(x => (x.texto?.length || 0) >= 3 && x.texto.length <= 7)).slice(0, n);
            const cores = ['#f59e0b', '#3b82f6', '#10b981', '#f43f5e', '#a855f7', '#f97316', '#06b6d4'];
            let html = '<div class="ordena-wrap">';

            itens.forEach(it => {
                if (!it.texto) return;
                const letras = Utils.shuffle(it.texto.split(''));
                html += `<div class="ordena-item">
                    <span class="ordena-emoji">${it.emoji || '📦'}</span>
                    <div class="letras-bag">`;
                letras.forEach((l, i) => {
                    html += `<div class="letra-balao" style="background:${cores[i % cores.length]}">${l}</div>`;
                });
                html += `</div>
                    <span class="ordena-seta">→</span>
                    <div class="ordena-linha"></div>
                </div>`;
            });
            
            // Espaço para escrever no final
            html += `<div style="margin-top:20px; border-bottom:3px solid #f59e0b; width:100%; height:40px;"></div>`;
            
            html += '</div>';
            return { inst: 'As letras estão embaralhadas! Coloque-as na ordem certa:', html };
        } catch {
            return { inst: 'Ordene as letras', html: '' };
        }
    },

    // Complete a frase
    frase(d) {
        try {
            const itens = Utils.shuffle(d.frases || []).slice(0, 2);
            let html = '<div class="frases-wrap">';

            itens.forEach(it => {
                const ops = Utils.shuffle([...(it.ops || [])]);
                html += `<div class="frase-bloco">
                    <div class="frase-item">
                        <span class="frase-emoji">${it.emoji || '📦'}</span>
                        <span class="frase-txt">${Utils.sanitizar(it.txt || '')} <span class="frase-lacuna">&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</span></span>
                    </div>
                    <div class="frase-opcoes">`;
                ops.forEach(o => {
                    html += `<span class="frase-opcao">${Utils.sanitizar(o || '')}</span>`;
                });
                html += '</div></div>';
            });
            
            // Espaço para escrever no final
            html += `<div style="margin-top:20px; border-bottom:3px solid #f59e0b; width:100%; height:40px;"></div>`;
            
            html += '</div>';
            return { inst: 'Circule a palavra certa e escreva na lacuna para completar cada frase:', html };
        } catch {
            return { inst: 'Complete a frase', html: '' };
        }
    },

    // Separa sílabas
    separaSilabas(d, n = 4) {
        try {
            const itens = Utils.shuffle((d.palavras || []).filter(x => (x.silabas?.length || 0) >= 2)).slice(0, n);
            let html = '<div class="separa-wrap">';

            itens.forEach(it => {
                html += `<div class="sep-item">
                    <span class="sep-emoji">${it.emoji || '📦'}</span>
                    <span class="sep-palavra">${Utils.sanitizar(it.texto || '')}</span>
                    <span style="color:#f59e0b;font-weight:900;margin:0 4px">→</span>
                    <div class="sep-traco"></div>
                </div>`;
            });
            
            // Espaço para escrever no final
            html += `<div style="margin-top:20px; border-bottom:3px solid #f59e0b; width:100%; height:40px;"></div>`;
            
            html += '</div>';
            return { inst: 'Separe as sílabas usando traço (exemplo: CA-SA):', html };
        } catch {
            return { inst: 'Separe as sílabas', html: '' };
        }
    },

    // Ditado visual (VERSÃO CORRIGIDA - MAIS ESPAÇO)
    ditado(d, n = 3) {
        try {
            const itens = Utils.shuffle(d.palavras || []).slice(0, n);
            let html = '<div style="display:flex; flex-direction:column; gap:20px; width:100%;">';

            itens.forEach(it => {
                html += `<div style="display:flex; align-items:center; gap:15px;">
                    <div style="font-size:36px; min-width:50px; text-align:center;">${it.emoji || '📦'}</div>
                    <div style="flex:1; border-bottom:2px solid #f59e0b; height:30px;"></div>
                </div>`;
            });
            
            // Espaço para escrever no final
            html += `<div style="margin-top:20px; border-bottom:3px solid #f59e0b; width:100%; height:40px;"></div>`;
            
            html += '</div>';
            return { inst: 'Escreva o nome de cada figura na linha abaixo:', html };
        } catch {
            return { inst: 'Ditado visual', html: '' };
        }
    },

    // Caça-palavras simplificado
    cacaPalavras(d) {
        try {
            const candidatas = (d.palavras || []).filter(x => {
                if (!x.texto) return false;
                const limpa = x.texto.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toUpperCase();
                return limpa.length >= 3 && limpa.length <= 6;
            });

            const palavras = Utils.shuffle(candidatas).slice(0, 3);
            const ROWS = 7, COLS = 9;
            const grid = Array.from({ length: ROWS }, () => Array(COLS).fill(''));
            const abc = 'ABCDEFGHIJKLMNOPRSTUVZ';

            palavras.forEach(pal => {
                if (!pal.texto) return;
                const w = pal.texto.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toUpperCase().replace(/[^A-Z]/g, '');
                if (!w.length) return;

                let ok = false, tries = 0;
                while (!ok && tries < 80) {
                    tries++;
                    const horiz = Math.random() > 0.4;
                    const row = Math.floor(Math.random() * (horiz ? ROWS : ROWS - w.length));
                    const col = Math.floor(Math.random() * (horiz ? COLS - w.length : COLS));
                    let livre = true;

                    for (let k = 0; k < w.length; k++) {
                        const r = horiz ? row : row + k;
                        const c = horiz ? col + k : col;
                        if (grid[r][c] && grid[r][c] !== w[k]) { livre = false; break; }
                    }

                    if (livre) {
                        for (let k = 0; k < w.length; k++) {
                            const r = horiz ? row : row + k;
                            const c = horiz ? col + k : col;
                            grid[r][c] = w[k];
                        }
                        ok = true;
                    }
                }
            });

            for (let r = 0; r < ROWS; r++) {
                for (let c = 0; c < COLS; c++) {
                    if (!grid[r][c]) grid[r][c] = abc[Math.floor(Math.random() * abc.length)];
                }
            }

            let gHtml = '<div class="caca-grid">';
            for (let r = 0; r < ROWS; r++) {
                gHtml += '<div class="caca-row">';
                for (let c = 0; c < COLS; c++) {
                    gHtml += `<div class="caca-cel">${grid[r][c]}</div>`;
                }
                gHtml += '</div>';
            }
            gHtml += '</div>';

            let pHtml = '<div class="caca-palavras">';
            palavras.forEach(x => {
                pHtml += `<div class="caca-pal-item">
                    <span>${x.emoji || '📦'}</span>
                    <span>${Utils.sanitizar(x.texto || '')}</span>
                </div>`;
            });
            pHtml += '</div>';

            return {
                inst: 'Encontre e circule as palavras escondidas no caça-palavras:',
                html: `<div class="caca-wrap">${gHtml}${pHtml}</div>`
            };
        } catch {
            return { inst: 'Caça-palavras', html: '' };
        }
    },

    // Inicial igual (VERSÃO CORRIGIDA - USA LETRAS DO TEMA)
inicialIgual(d) {
    try {
        const palavras = d.palavras || [];
        if (!palavras.length) return { inst: 'Pares com inicial igual', html: '' };

        // Pegar as primeiras letras DAS PALAVRAS DO TEMA
        const letrasDoTema = [...new Set(palavras.map(p => p.texto[0]).filter(l => l))];
        
        if (letrasDoTema.length === 0) {
            return { inst: 'Pares com inicial igual', html: '' };
        }
        
        // Sortear UMA letra que REALMENTE existe no tema
        const letraSorteada = Utils.pick(letrasDoTema);
        
        // Pega palavras que começam com essa letra
        const palavrasComLetra = palavras.filter(x => x.texto && x.texto[0] === letraSorteada);
        
        // Pega outras palavras para misturar (de outras letras)
        const outrasPalavras = palavras.filter(x => x.texto && x.texto[0] !== letraSorteada);
        
        // Mistura: 2-3 da letra sorteada + 2-3 de outras letras
        let opcoes = [];
        
        // Pega até 3 palavras da letra sorteada
        const amostraLetra = Utils.shuffle(palavrasComLetra).slice(0, 3);
        opcoes.push(...amostraLetra);
        
        // Pega até 3 palavras de outras letras
        const amostraOutras = Utils.shuffle(outrasPalavras).slice(0, 3);
        opcoes.push(...amostraOutras);
        
        // Embaralhar tudo
        opcoes = Utils.shuffle(opcoes).slice(0, 6);

        let html = `<div class="pares-wrap">
            <div class="pares-row" style="margin-bottom:10px;">
                <span style="font-size:18px; font-weight:bold;">Circule as figuras que começam com a letra:</span>
                <span style="background:#f59e0b; color:white; padding:5px 15px; border-radius:20px; font-size:20px; font-weight:bold; margin-left:10px;">${letraSorteada}</span>
            </div>
            <div style="display:grid; grid-template-columns:repeat(3,1fr); gap:15px; margin-top:10px;">`;

        opcoes.forEach(op => {
            html += `<div style="display:flex; flex-direction:column; align-items:center; text-align:center; background:white; padding:10px; border-radius:12px; border:1px solid #fcd34d;">
                <span style="font-size:42px; margin-bottom:5px;">${op.emoji || '📦'}</span>
                <span style="font-size:11px; font-weight:bold; color:#92400e; background:#fef3c7; padding:2px 8px; border-radius:12px;">${Utils.sanitizar(op.texto || '')}</span>
            </div>`;
        });
        
        // Espaço para escrever no final
        html += `</div>
            <div style="margin-top:20px; border-bottom:3px solid #f59e0b; width:100%; height:40px;"></div>
        </div>`;
        
        return { inst: `Circule as figuras cujo nome começa com a letra "${letraSorteada}":`, html };
        
    } catch (error) {
        console.error('Erro no inicialIgual:', error);
        return { inst: 'Circule as iniciais iguais', html: '' };
    }
    },

    // ===== MÉTODOS AUXILIARES =====
    criarLigarFallback(d) {
        const palavras = (d.palavras || []).slice(0, 3);
        if (palavras.length === 0) {
            return { 
                inst: 'Ligue as figuras aos nomes', 
                html: '<div style="padding:10px;text-align:center">✏️ Desenhe as ligações</div>' 
            };
        }
        
        let html = '<div style="display:flex; justify-content:space-between;">';
        html += '<div style="display:flex; flex-direction:column; gap:15px;">';
        palavras.forEach(p => {
            html += `<div style="font-size:32px; margin:5px">${p.emoji || '📦'}</div>`;
        });
        html += '</div>';
        
        html += '<div style="display:flex; flex-direction:column; gap:22px; width:40px;">';
        palavras.forEach(() => {
            html += '<div style="border-bottom:2px dashed orange; width:40px; height:2px; margin:15px 0;"></div>';
        });
        html += '</div>';
        
        html += '<div style="display:flex; flex-direction:column; gap:10px;">';
        palavras.forEach(p => {
            html += `<div style="background:#fef3c7; padding:6px 12px; border-radius:5px; font-weight:bold; text-align:center;">${p.texto}</div>`;
        });
        html += '</div>';
        html += '</div>';
        
        return { inst: 'Ligue cada figura ao seu nome (desenhe uma linha):', html };
    },

    criarCirculeLetraSimples(d) {
        const palavras = d.palavras?.slice(0, 3) || [];
        let html = '<div style="display:flex; flex-direction:column; gap:8px">';
        
        palavras.forEach(p => {
            html += `
                <div style="display:flex; align-items:center; gap:10px">
                    <span style="font-size:24px">${p.emoji || '📦'}</span>
                    <span style="font-size:18px">➡️</span>
                    <span style="font-size:20px">${p.texto?.[0] || '?'}</span>
                    <span style="font-size:20px;opacity:0.3">?</span>
                    <span style="font-size:20px;opacity:0.3">?</span>
                </div>
            `;
        });
        
        html += '</div>';
        return html;
    },

    criarSilabaSimples(d) {
        const palavras = (d.palavras || []).filter(p => p.silabas?.length >= 2).slice(0, 3);
        let html = '<div style="display:flex; flex-wrap:wrap; gap:10px">';
        
        palavras.forEach(p => {
            const silabas = p.silabas || [p.texto];
            html += `
                <div style="background:#fef3c7; padding:5px 8px; border-radius:6px">
                    ${silabas.map((s, i) => i === 1 ? '<span style="border-bottom:2px solid orange; padding:0 5px">___</span>' : `<span>${s}</span>`).join('')}
                    <span style="margin-left:5px">${p.emoji || '📦'}</span>
                </div>
            `;
        });
        
        html += '</div>';
        return html;
    },

    criarCompleteSimples(d) {
        const palavras = (d.palavras || []).slice(0, 3);
        let html = '<div style="display:flex; flex-direction:column; gap:8px">';
        
        palavras.forEach(p => {
            const letras = p.texto?.split('') || [];
            html += `
                <div style="display:flex; align-items:center; gap:8px">
                    <span style="font-size:22px">${p.emoji || '📦'}</span>
                    <div style="display:flex; gap:2px">
                        ${letras.map((l, i) => i === 1 ? '<div style="width:20px; height:20px; border:2px solid orange; border-radius:4px"></div>' : `<div style="width:20px; height:20px; background:#fef3c7; border:1px solid #fcd34d; border-radius:4px; display:flex; align-items:center; justify-content:center; font-weight:bold">${l}</div>`).join('')}
                    </div>
                </div>
            `;
        });
        
        html += '</div>';
        return html;
    }
}; // <-- FIM DO OBJETO EXERCICIOS


// ===== POOLS POR IDADE (VERSÃO CORRIGIDA) =====
const Pools = {
    4: [
        { nome: 'circuleLetra', fn: Exercicios.circuleLetra },
        { nome: 'inicialIgual', fn: Exercicios.inicialIgual },
        { nome: 'ligar', fn: (d) => Exercicios.ligar(d, 3) },
        { nome: 'rima', fn: (d) => Exercicios.rima(d, 4) },  // <-- PASSANDO IDADE 4
        { nome: 'ditado', fn: (d) => Exercicios.ditado(d, 3) },
        { nome: 'grade', fn: (d) => Exercicios.grade(d, 3) }
    ],
    5: [
        { nome: 'silabaFaltante', fn: Exercicios.silabaFaltante },
        { nome: 'montePalavra', fn: Exercicios.montePalavra },
        { nome: 'rima', fn: (d) => Exercicios.rima(d, 5) },  // <-- PASSANDO IDADE 5
        { nome: 'ditado', fn: (d) => Exercicios.ditado(d, 3) },
        { nome: 'grade', fn: (d) => Exercicios.grade(d, 3) },
        { nome: 'cacaPalavras', fn: Exercicios.cacaPalavras }
    ],
    6: [
        { nome: 'separaSilabas', fn: (d) => Exercicios.separaSilabas(d, 3) },
        { nome: 'ordenaLetras', fn: (d) => Exercicios.ordenaLetras(d, 3) },
        { nome: 'completePalavra', fn: (d) => Exercicios.completePalavra(d, 3) },
        { nome: 'frase', fn: Exercicios.frase },
        { nome: 'ditado', fn: (d) => Exercicios.ditado(d, 3) },
        { nome: 'cacaPalavras', fn: Exercicios.cacaPalavras }
    ]
};

// ===== GERENCIADOR DE ESTADO =====
const Estado = {
    nome: '',
    idade: null,
    tema: null,

    setNome(valor) {
        this.nome = valor ? valor.trim() : '';
    },

    setIdade(valor) {
        this.idade = valor;
    },

    setTema(valor) {
        this.tema = valor;
    },

    reset() {
        this.nome = '';
        this.idade = null;
        this.tema = null;
    },

    validar() {
        const erros = [];

        if (!this.nome) erros.push('nome');
        if (!this.idade) erros.push('idade');
        if (!this.tema) erros.push('tema');

        return erros;
    }
};

// ===== RENDERIZADOR (VERSÃO OTIMIZADA PARA A4) =====
const Renderizador = {
    folha: document.getElementById('folha'),
    telaForm: document.getElementById('tela-form'),
    telaFolha: document.getElementById('tela-folha'),

    getExercicios(d, idade) {
        try {
            const pool = Pools[idade] || Pools[4];
            
            // Embaralhar e pegar 6 exercícios
            const selecionados = Utils.shuffle(pool).slice(0, 6);
            const exercicios = [];
            
            // Gerar cada exercício com validação
            for (let i = 0; i < selecionados.length; i++) {
                const item = selecionados[i];
                try {
                    const ex = item.fn(d);
                    if (ex && ex.html && ex.html.trim() !== '') {
                        exercicios.push(ex);
                    } else {
                        // Se falhou, tenta um exercício alternativo
                        const alternativo = this.getExercicioAlternativo(d, idade);
                        if (alternativo) exercicios.push(alternativo);
                    }
                } catch (e) {
                    console.warn(`Erro no exercício ${item.nome}:`, e);
                    // Em caso de erro, usa fallback
                    exercicios.push({
                        inst: `Exercício ${i+1}`,
                        html: '<div style="padding:10px;text-align:center">✨ Complete no espaço abaixo</div>'
                    });
                }
            }
            
            // Garantir que temos 6 exercícios
            while (exercicios.length < 6) {
                exercicios.push({
                    inst: `Exercício ${exercicios.length + 1}`,
                    html: '<div style="padding:10px;text-align:center">🎨 Espaço para criar</div>'
                });
            }
            
            return exercicios;
            
        } catch (error) {
            console.error('Erro ao gerar exercícios:', error);
            // Retorna 6 exercícios genéricos em caso de erro total
            return Array(6).fill().map((_, i) => ({
                inst: `Exercício ${i+1}`,
                html: '<div style="padding:10px;text-align:center">✏️ Complete</div>'
            }));
        }
    },

    getExercicioAlternativo(d, idade) {
        try {
            if (idade === 4) {
                return {
                    inst: 'Circule a letra inicial:',
                    html: this.criarCirculeLetraSimples(d)
                };
            } else if (idade === 5) {
                return {
                    inst: 'Escreva a sílaba que falta:',
                    html: this.criarSilabaSimples(d)
                };
            } else {
                return {
                    inst: 'Complete a palavra:',
                    html: this.criarCompleteSimples(d)
                };
            }
        } catch {
            return null;
        }
    },

    // ===== MÉTODOS AUXILIARES =====
    criarCirculeLetraSimples(d) {
        const palavras = d.palavras?.slice(0, 3) || [];
        let html = '<div style="display:flex;flex-direction:column;gap:8px">';
        
        palavras.forEach(p => {
            html += `
                <div style="display:flex;align-items:center;gap:10px">
                    <span style="font-size:24px">${p.emoji || '📦'}</span>
                    <span style="font-size:18px">➡️</span>
                    <span style="font-size:20px">${p.texto?.[0] || '?'}</span>
                    <span style="font-size:20px;opacity:0.3">?</span>
                    <span style="font-size:20px;opacity:0.3">?</span>
                </div>
            `;
        });
        
        html += '</div>';
        return html;
    },

    criarSilabaSimples(d) {
        const palavras = (d.palavras || []).filter(p => p.silabas?.length >= 2).slice(0, 3);
        let html = '<div style="display:flex;flex-wrap:wrap;gap:10px">';
        
        palavras.forEach(p => {
            const silabas = p.silabas || [p.texto];
            html += `
                <div style="background:#fef3c7;padding:5px 8px;border-radius:6px">
                    ${silabas.map((s, i) => i === 1 ? '<span style="border-bottom:2px solid orange;padding:0 5px">___</span>' : `<span>${s}</span>`).join('')}
                    <span style="margin-left:5px">${p.emoji || '📦'}</span>
                </div>
            `;
        });
        
        html += '</div>';
        return html;
    },

    criarCompleteSimples(d) {
        const palavras = (d.palavras || []).slice(0, 3);
        let html = '<div style="display:flex;flex-direction:column;gap:8px">';
        
        palavras.forEach(p => {
            const letras = p.texto?.split('') || [];
            html += `
                <div style="display:flex;align-items:center;gap:8px">
                    <span style="font-size:22px">${p.emoji || '📦'}</span>
                    <div style="display:flex;gap:2px">
                        ${letras.map((l, i) => i === 1 ? '<div style="width:20px;height:20px;border:2px solid orange;border-radius:4px"></div>' : `<div style="width:20px;height:20px;background:#fef3c7;border:1px solid #fcd34d;border-radius:4px;display:flex;align-items:center;justify-content:center;font-weight:bold">${l}</div>`).join('')}
                    </div>
                </div>
            `;
        });
        
        html += '</div>';
        return html;
    },

    // Função para limitar o tamanho do HTML dos exercícios
    limitarHTML(html, maxLinhas = 4) {
        if (!html) return html;
        // Para o caça-palavras, reduzir o grid
        if (html.includes('caca-grid')) {
            return html.replace(/grid/g, 'grid_compacto');
        }
        return html;
    },

    render() {
        try {
            // Validar estado
            const erros = Estado.validar();
            if (erros.length > 0) {
                Utils.limparErros();
                erros.forEach(tipo => {
                    const el = document.getElementById(`erro-${tipo}`);
                    if (el) el.textContent = 'Campo obrigatório';
                });
                Utils.toast('Preencha todos os campos! 🌟');
                return false;
            }

            // Buscar tema
            const d = Banco[Estado.tema];
            if (!d) {
                Utils.toast('Tema não encontrado! 😢');
                return false;
            }

            // Sanitizar nome
            const nomeSanitizado = Utils.sanitizar(Estado.nome);

            // Gerar conteúdo
            const intro = (d.intro?.[Estado.idade] || '').replace(/\{n\}/g, nomeSanitizado);
            const aq = Exercicios.aquec(d, Estado.idade);
            const exercicios = this.getExercicios(d, Estado.idade);

            const nivelLabel = {
                4: 'Reconhecimento de Letras',
                5: 'Consciência Silábica',
                6: 'Leitura e Escrita'
            }[Estado.idade] || '';

            const fraseMotiv = d.frase?.[Estado.idade] || 'Parabéns!';
            const texCriativo = d.criativo?.[Estado.idade] || 'Desenhe livremente!';

            // Montar HTML dos cards - APENAS 6 EXERCÍCIOS
            let cardsHtml = '';
            exercicios.forEach((ex, i) => {
                if (ex && ex.html) {
                    cardsHtml += `<div class="card">
                        <div class="card-top">
                            <div class="cnum">${i + 1}</div>
                            <div class="cenun">${Utils.sanitizar(ex.inst || 'Exercício')}</div>
                        </div>
                        <div class="resp">${ex.html}</div>
                    </div>`;
                }
            });

            // Garantir que temos exatamente 6 cards
            if (exercicios.length < 6) {
                for (let i = exercicios.length; i < 6; i++) {
                    cardsHtml += `<div class="card">
                        <div class="card-top">
                            <div class="cnum">${i + 1}</div>
                            <div class="cenun">Exercício bônus</div>
                        </div>
                        <div class="resp">✨ Complete no espaço abaixo</div>
                    </div>`;
                }
            }

            // Montar folha completa
            this.folha.innerHTML = `
                <div class="fh">
                    <div class="fh-left">
                        <h1>${d.emoji || '🚀'} ${Utils.sanitizar(d.titulo || 'AstroKids')}</h1>
                        <div class="sub">Missão personalizada para ${nomeSanitizado} 💫</div>
                    </div>
                    <div class="fh-badge">🎂 ${Estado.idade} anos · ${nivelLabel}</div>
                </div>

                <div class="fbv">
                    <div class="fbv-emoji">🌟</div>
                    <div class="fbv-txt">${intro}</div>
                </div>

                <div class="fsec faq">
                    <div class="fsec-hdr">
                        <div class="fsec-titulo">🧠 Aqueça o Cérebro</div>
                        <span class="chip" style="background:#2563eb">Aquecimento</span>
                    </div>
                    <div class="faq-box">
                        <div class="faq-inst">${aq.inst || ''}</div>
                        ${aq.html || ''}
                    </div>
                </div>

                <div class="fsec fex">
                    <div class="fsec-hdr">
                        <div class="fsec-titulo">✏️ Hora de Aprender</div>
                        <span class="chip" style="background:#d97706">6 Exercícios</span>
                    </div>
                    <div class="ex-grid">${cardsHtml || '<div class="card">Erro ao carregar exercícios</div>'}</div>
                </div>

                <div class="fsec fcr">
                    <div class="fsec-hdr">
                        <div class="fsec-titulo">🎨 Momento Criativo</div>
                        <span class="chip" style="background:#e11d48">Arte Livre</span>
                    </div>
                    <div class="fcr-desc">${Utils.sanitizar(texCriativo)}</div>
                    <div class="caixa">
                        <div style="font-size:24px">✏️</div>
                        <div class="caixa-label">Espaço de ${nomeSanitizado}</div>
                    </div>
                </div>

                <div class="ffooter">
                    <div class="ffrase-box">
                        <div class="ffrase">🌈 "${Utils.sanitizar(fraseMotiv)}"</div>
                    </div>
                    <div class="ffooter-dir">
                        <div class="fdata">Data: ____/____/______</div>
                        <div class="fcredito">Gerado por AstroKids</div>
                    </div>
                </div>
            `;

            // Verificar altura e ajustar se necessário
            setTimeout(() => {
                const alturaAtual = this.folha.scrollHeight;
                const alturaMaxima = 1100; // ~297mm em pixels
                
                if (alturaAtual > alturaMaxima) {
                    console.log('Ajustando altura...');
                    this.folha.classList.add('a4-compact');
                }
            }, 100);

            // Trocar telas
            this.telaForm.style.display = 'none';
            this.telaFolha.style.display = 'block';
            window.scrollTo(0, 0);

            Utils.limparErros();
            return true;

        } catch (error) {
            console.error('Erro no render:', error);
            Utils.toast('Ops! Algo deu errado. Tente novamente. 🔧');
            return false;
        }
    }
}; // <-- FIM DO RENDERIZADOR

// ===== INICIALIZAÇÃO =====
document.addEventListener('DOMContentLoaded', () => {
    // Estrelas animadas
    const c = document.getElementById('cvs');
    if (c) {
        const ctx = c.getContext('2d');
        c.width = window.innerWidth;
        c.height = window.innerHeight;

        const estrelas = Array.from({ length: 100 }, () => ({
            x: Math.random() * c.width,
            y: Math.random() * c.height,
            r: Math.random() * 1.4 + 0.3,
            a: Math.random(),
            da: (Math.random() * 0.007 + 0.003) * (Math.random() < 0.5 ? 1 : -1)
        }));

        function animar() {
            ctx.clearRect(0, 0, c.width, c.height);
            estrelas.forEach(s => {
                s.a = Math.max(0.05, Math.min(1, s.a + s.da));
                if (s.a <= 0.05 || s.a >= 1) s.da *= -1;
                ctx.beginPath();
                ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
                ctx.fillStyle = `rgba(255, 255, 255, ${s.a})`;
                ctx.fill();
            });
            requestAnimationFrame(animar);
        }
        animar();

        window.addEventListener('resize', () => {
            c.width = window.innerWidth;
            c.height = window.innerHeight;
        });
    }

    // ===== EVENT LISTENERS =====

    // Botões de idade
    document.querySelectorAll('.idade-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            document.querySelectorAll('.idade-btn').forEach(b => b.classList.remove('sel'));
            btn.classList.add('sel');

            const idade = parseInt(btn.dataset.idade, 10);
            Estado.setIdade(idade);

            const erroEl = document.getElementById('erro-idade');
            if (erroEl) erroEl.textContent = '';
        });
    });

    // Input nome
    const inpNome = document.getElementById('inp-nome');
    if (inpNome) {
        inpNome.addEventListener('input', (e) => {
            Estado.setNome(e.target.value);
            const erroEl = document.getElementById('erro-nome');
            if (erroEl) erroEl.textContent = '';
        });
    }

    // Select tema
    const inpTema = document.getElementById('inp-tema');
    if (inpTema) {
        inpTema.addEventListener('change', (e) => {
            Estado.setTema(e.target.value);
            const erroEl = document.getElementById('erro-tema');
            if (erroEl) erroEl.textContent = '';
        });
    }

    // Botão gerar
    const btnGerar = document.getElementById('btn-gerar');
    if (btnGerar) {
        btnGerar.addEventListener('click', (e) => {
            e.preventDefault();
            Renderizador.render();
        });
    }

    // Botão voltar
    const btnVoltar = document.getElementById('btn-voltar');
    if (btnVoltar) {
        btnVoltar.addEventListener('click', () => {
            Renderizador.telaForm.style.display = 'flex';
            Renderizador.telaFolha.style.display = 'none';
            window.scrollTo(0, 0);
        });
    }

    // Botão nova variação
    const btnNova = document.getElementById('btn-nova');
    if (btnNova) {
        btnNova.addEventListener('click', () => {
            Renderizador.render();
        });
    }

    // Botão imprimir
    const btnImprimir = document.getElementById('btn-imprimir');
    if (btnImprimir) {
        btnImprimir.addEventListener('click', () => {
            window.print();
        });
    }

    // Tecla Enter no input
    if (inpNome) {
        inpNome.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                e.preventDefault();
                Renderizador.render();
            }
        });
    }
});
