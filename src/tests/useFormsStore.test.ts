import { describe, it, expect, beforeEach } from 'vitest';
import { useFormsStore } from '../store/useFormsStore';

const mockSubmission = {
  id: '1',
  name: 'John',
  age: 25,
  email: 'john@example.com',
  gender: 'male',
  password: 'secret',
  country: 'Georgia',
  terms: true,
  imageBase64: 'data:image/png;base64,abc',
  isNew: true,
};

describe('useFormsStore', () => {
  beforeEach(() => {
    useFormsStore.setState({ submissions: [] });
  });

  it('starts with empty submissions', () => {
    expect(useFormsStore.getState().submissions).toHaveLength(0);
  });

  it('adds a submission', () => {
    useFormsStore.getState().addSubmission(mockSubmission);
    expect(useFormsStore.getState().submissions).toHaveLength(1);
  });

  it('adds submission to the front', () => {
    const second = { ...mockSubmission, id: '2', name: 'Jane' };
    useFormsStore.getState().addSubmission(mockSubmission);
    useFormsStore.getState().addSubmission(second);
    expect(useFormsStore.getState().submissions[0].name).toBe('Jane');
  });

  it('marks submission as old', () => {
    useFormsStore.getState().addSubmission(mockSubmission);
    useFormsStore.getState().markAsOld('1');
    expect(useFormsStore.getState().submissions[0].isNew).toBe(false);
  });

  it('has countries list', () => {
    expect(useFormsStore.getState().countries.length).toBeGreaterThan(0);
  });
});
