export class GetYogaSessionsUseCase {
    yogaRepository;
    constructor(yogaRepository) {
        this.yogaRepository = yogaRepository;
    }
    async execute(filters) {
        return this.yogaRepository.findAll(filters);
    }
}
