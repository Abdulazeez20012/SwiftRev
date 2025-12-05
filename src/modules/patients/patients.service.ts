import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Patient } from '../../schemas/patient.schema';
import { CreatePatientDto } from './dto/create-patient.dto';
import { UpdatePatientDto } from './dto/update-patient.dto';
import { SearchPatientDto } from './dto/search-patient.dto';
import { PaginationDto } from '../../common/dto/pagination.dto';
import { IdGenerator } from '../../common/utils/id-generator.util';
import { WalletsService } from '../wallets/wallets.service';

@Injectable()
export class PatientsService {
  constructor(
    @InjectModel(Patient.name) private patientModel: Model<Patient>,
    private walletsService: WalletsService,
  ) {}

  async create(createPatientDto: CreatePatientDto, userId: string): Promise<Patient> {
    const patientId = IdGenerator.generatePatientId();

    const patient = new this.patientModel({
      ...createPatientDto,
      patientId,
      createdBy: userId,
    });

    const savedPatient = await patient.save();

    // Create wallet for patient
    const wallet = await this.walletsService.create({
      patient: savedPatient._id.toString(),
      balance: 0,
    });

    savedPatient.wallet = wallet._id;
    await savedPatient.save();

    return savedPatient;
  }

  async findAll(paginationDto: PaginationDto) {
    const { page = 1, limit = 10 } = paginationDto;
    const skip = (page - 1) * limit;

    const [data, total] = await Promise.all([
      this.patientModel
        .find()
        .populate('wallet')
        .populate('createdBy', 'name email')
        .skip(skip)
        .limit(limit)
        .sort({ createdAt: -1 })
        .exec(),
      this.patientModel.countDocuments(),
    ]);

    return {
      data,
      total,
      page,
      limit,
      totalPages: Math.ceil(total / limit),
    };
  }

  async findById(id: string): Promise<Patient> {
    const patient = await this.patientModel
      .findById(id)
      .populate('wallet')
      .populate('createdBy', 'name email')
      .exec();

    if (!patient) {
      throw new NotFoundException('Patient not found');
    }

    return patient;
  }

  async findByPatientId(patientId: string): Promise<Patient> {
    const patient = await this.patientModel.findOne({ patientId }).populate('wallet').exec();

    if (!patient) {
      throw new NotFoundException('Patient not found');
    }

    return patient;
  }

  async search(searchDto: SearchPatientDto, paginationDto: PaginationDto) {
    const { name, phone, patientId } = searchDto;
    const { page = 1, limit = 10 } = paginationDto;
    const skip = (page - 1) * limit;

    const query: any = {};

    if (name) {
      query.name = { $regex: name, $options: 'i' };
    }

    if (phone) {
      query.phone = { $regex: phone, $options: 'i' };
    }

    if (patientId) {
      query.patientId = { $regex: patientId, $options: 'i' };
    }

    const [data, total] = await Promise.all([
      this.patientModel
        .find(query)
        .populate('wallet')
        .skip(skip)
        .limit(limit)
        .sort({ createdAt: -1 })
        .exec(),
      this.patientModel.countDocuments(query),
    ]);

    return {
      data,
      total,
      page,
      limit,
      totalPages: Math.ceil(total / limit),
    };
  }

  async update(id: string, updatePatientDto: UpdatePatientDto, userId: string): Promise<Patient> {
    const patient = await this.patientModel
      .findByIdAndUpdate(id, { ...updatePatientDto, updatedBy: userId }, { new: true })
      .populate('wallet')
      .exec();

    if (!patient) {
      throw new NotFoundException('Patient not found');
    }

    return patient;
  }

  async remove(id: string): Promise<void> {
    const result = await this.patientModel.findByIdAndDelete(id).exec();
    if (!result) {
      throw new NotFoundException('Patient not found');
    }
  }
}
