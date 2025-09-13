// EMS Resource Modules
//---------------------------------------------------------------------------

#ifndef ProductsResourceUH
#define ProductsResourceUH
//---------------------------------------------------------------------------
#include <System.Classes.hpp>
#include <System.SysUtils.hpp>
#include <EMS.Services.hpp>
#include <EMS.ResourceAPI.hpp>
#include <EMS.ResourceTypes.hpp>
#include <FireDAC.Comp.Client.hpp>
#include "DatabaseU.h"
#include <Windows.h>
//---------------------------------------------------------------------------
#pragma explicit_rtti methods (public)
class ProductsResourceU : public TObject
{
private:
public:
	__fastcall ProductsResourceU(TComponent* Owner);
	void GetAllProducts(TEndpointContext* AContext, TEndpointRequest* ARequest, TEndpointResponse* AResponse);
	void GetProduct(TEndpointContext* AContext, TEndpointRequest* ARequest, TEndpointResponse* AResponse);
	void PostProduct(TEndpointContext* AContext, TEndpointRequest* ARequest, TEndpointResponse* AResponse);
	void PutProduct(TEndpointContext* AContext, TEndpointRequest* ARequest, TEndpointResponse* AResponse);
	void DeleteProduct(TEndpointContext* AContext, TEndpointRequest* ARequest, TEndpointResponse* AResponse);
};
#endif
