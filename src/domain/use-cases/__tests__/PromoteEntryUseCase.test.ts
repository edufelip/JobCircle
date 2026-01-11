import { PromoteEntryUseCase } from '../PromoteEntryUseCase';
import { Entry } from '../../entities/WorkTimeline';

describe('PromoteEntryUseCase', () => {
  let useCase: PromoteEntryUseCase;
  let mockEntryRepo: any;
  let mockAccRepo: any;
  let mockApRepo: any;

  const mockEntry: Entry = {
    id: 'entry-1',
    text: 'Completed the login flow',
    timestamp: new Date(),
    classification: 'other',
    dateKey: '20231027',
    dailyLogId: 'log-1',
    tags: [],
    peopleIds: [],
    workItemIds: [],
    createdAt: new Date(),
    updatedAt: new Date(),
  };

  beforeEach(() => {
    mockEntryRepo = { updateEntry: jest.fn().mockResolvedValue(undefined) };
    mockAccRepo = { createAccomplishment: jest.fn().mockResolvedValue({}) };
    mockApRepo = { createAttentionPoint: jest.fn().mockResolvedValue({}) };
    useCase = new PromoteEntryUseCase(mockEntryRepo, mockAccRepo, mockApRepo);
  });

  it('should create an accomplishment and update entry classification to win', async () => {
    await useCase.toAccomplishment('user-1', 'env-1', mockEntry);

    expect(mockAccRepo.createAccomplishment).toHaveBeenCalledWith('user-1', 'env-1', expect.objectContaining({
      entryId: 'entry-1',
      title: 'Completed the login flow',
    }));

    expect(mockEntryRepo.updateEntry).toHaveBeenCalledWith('user-1', 'env-1', 'entry-1', {
      classification: 'win'
    });
  });

  it('should create an attention point and update entry classification to risk', async () => {
    await useCase.toAttentionPoint('user-1', 'env-1', mockEntry);

    expect(mockApRepo.createAttentionPoint).toHaveBeenCalledWith('user-1', 'env-1', expect.objectContaining({
      entryId: 'entry-1',
    }));

    expect(mockEntryRepo.updateEntry).toHaveBeenCalledWith('user-1', 'env-1', 'entry-1', {
      classification: 'risk'
    });
  });
});
