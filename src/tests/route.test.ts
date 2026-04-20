/**
 * @jest-environment node
 */

import { POST } from '@/app/api/vehicle/route';

describe('POST /api/vehicle', () => {
  it('returns submission details and logbook content for a valid request', async () => {
    const formData = new FormData();
    formData.append('make', 'tesla');
    formData.append('model', 'Model 3');
    formData.append('badge', 'Performance');
    formData.append(
      'logbook',
      new File(['Service completed'], 'logbook.txt', { type: 'text/plain' })
    );

    const request = new Request('http://localhost:3000/api/vehicle', {
      method: 'POST',
      body: formData
    });

    const response = await POST(request);
    const body = await response.json();

    expect(response.status).toBe(200);
    expect(body).toEqual({
      make: 'tesla',
      model: 'Model 3',
      badge: 'Performance',
      logbookContent: 'Service completed'
    });
  });

  it('returns 400 when make is missing', async () => {
    const formData = new FormData();
    formData.append('model', 'Model 3');
    formData.append('badge', 'Performance');
    formData.append(
      'logbook',
      new File(['Service completed'], 'logbook.txt', { type: 'text/plain' })
    );

    const request = new Request('http://localhost:3000/api/vehicle', {
      method: 'POST',
      body: formData
    });

    const response = await POST(request);
    const body = await response.json();

    expect(response.status).toBe(400);
    expect(body.message).toBe('Make, model and badge are required.');
  });

  it('returns 400 for invalid badge selection', async () => {
    const formData = new FormData();
    formData.append('make', 'tesla');
    formData.append('model', 'Model 3');
    formData.append('badge', 'XR8');
    formData.append(
      'logbook',
      new File(['Service completed'], 'logbook.txt', { type: 'text/plain' })
    );

    const request = new Request('http://localhost:3000/api/vehicle', {
      method: 'POST',
      body: formData
    });

    const response = await POST(request);
    const body = await response.json();

    expect(response.status).toBe(400);
    expect(body.message).toBe('Selected make, model and badge combination is invalid.');
  });

  it('returns 400 when logbook file is missing', async () => {
    const formData = new FormData();
    formData.append('make', 'tesla');
    formData.append('model', 'Model 3');
    formData.append('badge', 'Performance');

    const request = new Request('http://localhost:3000/api/vehicle', {
      method: 'POST',
      body: formData
    });

    const response = await POST(request);
    const body = await response.json();

    expect(response.status).toBe(400);
    expect(body.message).toBe('Logbook file is required.');
  });

  it('returns 400 for invalid file type', async () => {
    const formData = new FormData();
    formData.append('make', 'tesla');
    formData.append('model', 'Model 3');
    formData.append('badge', 'Performance');
    formData.append(
      'logbook',
      new File(['fake pdf'], 'logbook.pdf', { type: 'application/pdf' })
    );

    const request = new Request('http://localhost:3000/api/vehicle', {
      method: 'POST',
      body: formData
    });

    const response = await POST(request);
    const body = await response.json();

    expect(response.status).toBe(400);
    expect(body.message).toBe('Only plain text logbook files are allowed.');
  });
});