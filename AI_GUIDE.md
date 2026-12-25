# PharmaLab AI assistant

## Run
    npm install
    pip install -r ai/requirements.txt     # HermiT ships with Owlready2; Java must be on PATH
    npm start                              # with a .env: node --env-file=.env server/server.js
    npm test

## How it works
- `public/js/ai/widget.js`: chat panel. Reads the open experiment, step and mistakes from the engine.
- `ai/assistant.js`: reads `ai/PharmaLab_Ontology.owl`, picks facts by keyword, serves `/api/ai/*`.
- `ai/reasoner.py`: defines "ReadySetup" as having every item the experiment `requiresEquipment` / `usesMaterial`,
  then asks HermiT whether the ticked setup is an instance. "Not ready" means readiness is not entailed (OWL open world);
  the missing list is a plain set difference. The definition is built in memory, so the .owl file is unchanged.
- Protégé: open and edit the .owl file, save as RDF/XML, restart the server.
- LLM (optional, needs a key): rewords the retrieved facts, including into Arabic. Set values in `.env`.

## Limits
- Without a key: keyword matching only; Arabic questions work for common topics but answers are in English.
- Readiness uses your ticks, because the simulation does not expose selected equipment. Ticks are not measured safety checks.
- The ontology has no per-experiment safety requirements; only general safety concepts are shown.
- Step counts match between simulation and ontology for all six experiments; wording may differ.
- ruleExpression text is not executed. Score explanation is limited to criteria and recorded mistakes.
