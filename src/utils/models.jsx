// Small helpers for the list of AI models

// A saved choice may point to a model that no longer exists.
// Then the first model of the list is used.
export const findModel = (models, modelId) =>
    models.find((model) => model.id === modelId) || models[0];

// Old replies stay in your chats, also when their model is gone
export const findModelName = (models, modelId) => {
    if (!models || !modelId) {
        return undefined;
    }

    return models.find((model) => model.id === modelId)?.name || 'Other model';
};
