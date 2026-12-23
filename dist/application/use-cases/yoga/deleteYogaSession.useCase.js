export class DeleteYogaSessionUseCase {
    yogaRepository;
    constructor(yogaRepository) {
        this.yogaRepository = yogaRepository;
    }
    async execute(id) {
        const existing = await this.yogaRepository.findById(id);
        if (!existing) {
            throw new Error(`Yoga session with ID ${id} not found.`);
        }
        await this.yogaRepository.delete(id);
    }
}
