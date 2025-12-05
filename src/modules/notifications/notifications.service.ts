import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import {
  Notification,
  NotificationType,
  NotificationPriority,
} from '../../schemas/notification.schema';
import { PaginationDto } from '../../common/dto/pagination.dto';

@Injectable()
export class NotificationsService {
  constructor(@InjectModel(Notification.name) private notificationModel: Model<Notification>) {}

  async create(
    type: NotificationType,
    title: string,
    message: string,
    recipients: string[],
    priority: NotificationPriority = NotificationPriority.MEDIUM,
    metadata?: any,
  ): Promise<Notification> {
    const notification = new this.notificationModel({
      type,
      title,
      message,
      recipients,
      priority,
      metadata,
    });

    return notification.save();
  }

  async createFailedSyncNotification(transactionId: string, error: string): Promise<Notification> {
    return this.create(
      NotificationType.FAILED_SYNC,
      'Transaction Sync Failed',
      `Transaction ${transactionId} failed to sync: ${error}`,
      [], // Send to admins
      NotificationPriority.HIGH,
      { transactionId, error },
    );
  }

  async createLowBalanceNotification(patientId: string, balance: number): Promise<Notification> {
    return this.create(
      NotificationType.LOW_BALANCE,
      'Low Wallet Balance',
      `Patient wallet balance is low: $${balance}`,
      [], // Send to finance team
      NotificationPriority.MEDIUM,
      { patientId, balance },
    );
  }

  async createOverdueBillNotification(billId: string, patientName: string): Promise<Notification> {
    return this.create(
      NotificationType.OVERDUE_BILL,
      'Overdue Bill Alert',
      `Bill for patient ${patientName} is overdue`,
      [], // Send to finance team
      NotificationPriority.HIGH,
      { billId },
    );
  }

  async findAll(paginationDto: PaginationDto, userId?: string) {
    const { page = 1, limit = 10 } = paginationDto;
    const skip = (page - 1) * limit;

    const query = userId ? { recipients: userId } : {};

    const [data, total] = await Promise.all([
      this.notificationModel.find(query).skip(skip).limit(limit).sort({ createdAt: -1 }).exec(),
      this.notificationModel.countDocuments(query),
    ]);

    return {
      data,
      total,
      page,
      limit,
      totalPages: Math.ceil(total / limit),
    };
  }

  async markAsRead(id: string): Promise<Notification> {
    return this.notificationModel
      .findByIdAndUpdate(id, { isRead: true, readAt: new Date() }, { new: true })
      .exec();
  }

  async getUnreadCount(userId: string): Promise<number> {
    return this.notificationModel.countDocuments({
      recipients: userId,
      isRead: false,
    });
  }
}
