export class YogaSession {
    id;
    title;
    duration;
    format;
    suitableFor;
    days;
    time;
    scheduleItems;
    description;
    level;
    ageGroup;
    instructor;
    location;
    capacity;
    enrolledCount;
    price;
    priceAmount;
    priceUnit;
    status;
    imageUrl;
    createdAt;
    updatedAt;
    constructor(props) {
        this.id = props.id;
        this.title = props.title;
        this.duration = props.duration || '60 mins';
        this.format = props.format || 'offline';
        this.suitableFor = props.suitableFor || 'Beginner (All Ages)';
        this.days = props.days || [];
        this.time = props.time || null;
        this.scheduleItems = props.scheduleItems || null;
        this.description = props.description;
        this.level = props.level || 'Beginner';
        this.ageGroup = props.ageGroup || null;
        this.instructor = props.instructor || null;
        this.location = props.location || null;
        this.capacity = props.capacity ?? null;
        this.enrolledCount = props.enrolledCount ?? 0;
        this.price = props.price || null;
        this.priceAmount = props.priceAmount || null;
        this.priceUnit = props.priceUnit || null;
        this.status = props.status || 'active';
        this.imageUrl = props.imageUrl || null;
        this.createdAt = props.createdAt ?? new Date();
        this.updatedAt = props.updatedAt ?? new Date();
    }
}
