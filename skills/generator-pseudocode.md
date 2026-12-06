INPUT apiSpec, businessRules, selectedEndpoints
contractIndex = indexDocumentSections(apiSpec, businessRules)
drafts = []

FOR each endpoint IN selectedEndpoints
    contract = readEndpointContract(contractIndex, endpoint)
    evidence = getReferencedRules(contractIndex, endpoint)
    partitions = proposeParameterPartitions(contract, evidence)
    behavior = proposeBusinessStates(contract, evidence)
    expectations = deriveDocumentedResponseRules(contract, evidence)

    candidates = AI.proposeCases(contract, partitions, behavior, expectations)
    FOR each candidate IN candidates
        candidate.requirement = pointToSource(candidate, contractIndex)
        candidate.questions = listUnsupportedAssumptions(candidate, contractIndex)
        candidate.preconditions = identifyFixtures(candidate, evidence)
        candidate = preserveExpectedAndObservedAsSeparateFields(candidate)
        drafts.append(candidate)

drafts = mergeCasesWithSameIntent(drafts)
reviewed = HUMAN.auditAndExtend(drafts)
EXPORT reviewed.toCaseCatalog()
EXPORT reviewed.approvedCasesWithKnownSetup().toPostmanCollection()