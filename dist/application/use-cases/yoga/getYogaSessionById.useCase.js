export class GetYogaSessionByIdUseCase {
    yogaRepository;
    constructor(yogaRepository) {
        this.yogaRepository = yogaRepository;
    }
    async execute(id) {
        return this.yogaRepository.findById(id);
    }
}
