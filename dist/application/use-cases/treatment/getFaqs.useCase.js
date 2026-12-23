import { FAQS_DATA } from '../../../infrastructure/data/treatmentData.js';
export class GetFaqsUseCase {
    async execute() {
        return {
            faqs: FAQS_DATA,
        };
    }
}
