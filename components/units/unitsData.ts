import type { Unit } from "./UnitCard"

/**
 * Unidades Crenorte e suas localidades atendidas (jurisdição).
 * -----------------------------------------------------------------------
 * As listas de localidades foram esvaziadas e serão preenchidas novamente
 * com os dados atualizados. Enquanto a lista de uma unidade estiver vazia,
 * o card não exibe a seção "Localidades atendidas".
 * Os telefones ainda não foram informados — o campo
 * "phones" está com um texto placeholder até recebermos os números reais
 * de cada unidade; substitua assim que estiverem disponíveis.
 *
 * Estrutura: um objeto por estado (chave = sigla do estado em minúsculo),
 * cada estado tem uma lista de unidades, e cada unidade tem sua própria
 * lista de localidades (cidades/municípios) atendidas. Para adicionar uma
 * nova unidade, basta incluir mais um objeto na lista do estado
 * correspondente; para adicionar um novo estado, crie uma nova chave aqui
 * e inclua a sigla na lista VISIBLE_STATE_IDS em components/NovasUnidades.tsx.
 */
export const unitsByState: Record<string, Unit[]> = {
    ac: [
        {
            name: "Plácido de Castro",
            phones: ["Solicite seu microcrédito online"],
            localities: [],
        },
        {
            name: "Rio Branco",
            phones: ["Solicite seu microcrédito online"],
            localities: [],
        },
    ],
    am: [
        {
            name: "Manaus",
            phones: ["Solicite seu microcrédito online"],
            localities: [],
        },
    ],
    ap: [
        {
            name: "Macapá",
            phones: ["Solicite seu microcrédito online"],
            localities: [],
        },
        {
            name: "Santana",
            phones: ["Solicite seu microcrédito online"],
            localities: [],
        },
    ],
    ma: [
        {
            name: "Alto Parnaíba",
            phones: ["Solicite seu microcrédito online"],
            localities: [],
        },
        {
            name: "Balsas",
            phones: ["Solicite seu microcrédito online"],
            localities: [],
        },
        {
            name: "Carolina",
            phones: ["Solicite seu microcrédito online"],
            localities: [],
        },
        {
            name: "Estreito",
            phones: ["Solicite seu microcrédito online"],
            localities: [],
        },
    ],
    mt: [
        {
            name: "Lucas do Rio Verde",
            phones: ["Solicite seu microcrédito online"],
            localities: [],
        },
        {
            name: "Sinop",
            phones: ["Solicite seu microcrédito online"],
            localities: [],
        },
        {
            name: "Tangará da Serra",
            phones: ["Solicite seu microcrédito online"],
            localities: [],
        },
    ],
    pa: [
        {
            name: "Altamira",
            phones: ["Solicite seu microcrédito online"],
            localities: [],
        },
        {
            name: "Ananindeua",
            phones: ["Solicite seu microcrédito online"],
            localities: [],
        },
        {
            name: "Belém",
            phones: ["Solicite seu microcrédito online"],
            localities: [],
        },
        {
            name: "Bragança",
            phones: ["Solicite seu microcrédito online"],
            localities: [],
        },
        {
            name: "Capanema",
            phones: ["Solicite seu microcrédito online"],
            localities: [],
        },
        {
            name: "Castanhal",
            phones: ["Solicite seu microcrédito online"],
            localities: [],
        },
        {
            name: "Dom Eliseu",
            phones: ["Solicite seu microcrédito online"],
            localities: [],
        },
        {
            name: "Jacundá",
            phones: ["Solicite seu microcrédito online"],
            localities: [],
        },
        {
            name: "Marabá",
            phones: ["Solicite seu microcrédito online"],
            localities: [],
        },
        {
            name: "Novo Progresso",
            phones: ["Solicite seu microcrédito online"],
            localities: [],
        },
        {
            name: "Pacajá",
            phones: ["Solicite seu microcrédito online"],
            localities: [],
        },
        {
            name: "Paragominas",
            phones: ["Solicite seu microcrédito online"],
            localities: [],
        },
        {
            name: "Parauapebas",
            phones: ["Solicite seu microcrédito online"],
            localities: [],
        },
        {
            name: "Placas",
            phones: ["Solicite seu microcrédito online"],
            localities: [],
        },
        {
            name: "Redenção",
            phones: ["Solicite seu microcrédito online"],
            localities: [],
        },
        {
            name: "Rurópolis",
            phones: ["Solicite seu microcrédito online"],
            localities: [],
        },
        {
            name: "Santarém",
            phones: ["Solicite seu microcrédito online"],
            localities: [],
        },
        {
            name: "Tomé Açu",
            phones: ["Solicite seu microcrédito online"],
            localities: [],
        },
        {
            name: "Tucumã",
            phones: ["Solicite seu microcrédito online"],
            localities: [],
        },
        {
            name: "Tucuruí",
            phones: ["Solicite seu microcrédito online"],
            localities: [],
        },
        {
            name: "Uruará",
            phones: ["Solicite seu microcrédito online"],
            localities: [],
        },
        {
            name: "Xinguara",
            phones: ["Solicite seu microcrédito online"],
            localities: [],
        },
    ],
    ro: [
        {
            name: "Buritis",
            phones: ["Solicite seu microcrédito online"],
            localities: [],
        },
        {
            name: "Extrema",
            phones: ["Solicite seu microcrédito online"],
            localities: [],
        },
        {
            name: "Machadinho D'Oeste",
            phones: ["Solicite seu microcrédito online"],
            localities: [],
        },
        {
            name: "Pimenta Bueno",
            phones: ["Solicite seu microcrédito online"],
            localities: [],
        },
        {
            name: "Porto Velho",
            phones: ["Solicite seu microcrédito online"],
            localities: [],
        },
        {
            name: "São Miguel do Guaporé",
            phones: ["Solicite seu microcrédito online"],
            localities: [],
        },
    ],
    rr: [
        {
            name: "Boa Vista",
            phones: ["Solicite seu microcrédito online"],
            localities: [],
        },
    ],
    to: [
        {
            name: "Araguatins",
            phones: ["Solicite seu microcrédito online"],
            localities: [],
        },
        {
            name: "Colinas do Tocantins",
            phones: ["Solicite seu microcrédito online"],
            localities: [],
        },
        {
            name: "Guaraí",
            phones: ["Solicite seu microcrédito online"],
            localities: [],
        },
        {
            name: "Palmas",
            phones: ["Solicite seu microcrédito online"],
            localities: [],
        },
        {
            name: "Pedro Afonso",
            phones: ["Solicite seu microcrédito online"],
            localities: [],
        },
        {
            name: "Tocantinópolis",
            phones: ["Solicite seu microcrédito online"],
            localities: [],
        },
        {
            name: "Xambioá",
            phones: ["Solicite seu microcrédito online"],
            localities: [],
        },
    ],
}
