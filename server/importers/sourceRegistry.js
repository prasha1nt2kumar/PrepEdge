export const sourceRegistry = {

  "nta": {
    name: "National Testing Agency",

    allowed: true,

    methods: ["official-download"],

    attribution: "Source: National Testing Agency, Government of India",

    licence: "NTA copyright policy applies"
  },

  "licensed-provider": {
    name: "Licensed Question Provider",

    allowed: true,

    methods: ["api", "csv", "pdf"],

    attribution: "As specified in provider agreement",

    licence: "Contractual permission required"
  },

  "prepedge-original": {
    name: "PrepEdge Original",

    allowed: true,

    methods: ["manual", "csv", "json"],

    attribution: "PrepEdge",

    licence: "original"
  }

};

export const validateSource = (sourceId) => {

  const source = sourceRegistry[sourceId];

  if (!source || !source.allowed) {
    throw new Error("Question source not approved");
  }

  return source;

};