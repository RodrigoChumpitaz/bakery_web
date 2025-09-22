import { useRef, useState } from 'react';
import {
  Button,
  Card,
  Flex,
} from '@chakra-ui/react';
import { Provider } from './components/ui/provider';
import { Modal } from './components/ui/dialog';
import { Toaster, toaster } from './components/ui/toaster';
import { SupplyForm, type SupplyFormRef } from './components/ui/supply/supplyForm';
import { RecipeHeaderForm, type RecipeHeaderFormRef } from './components/ui/header/recipeHeaderForm';
import { ControlForm, type ControlFormRef } from './components/ui/control/controlForm';
import { recipeMap } from './maps';
import { suppliesDefaultValues } from './utils/mock';
import { useCreateRecipe } from './hooks/api/recipe/createRecipe.hook';
import { GainResultTable } from './components/ui/dataTable';
import { isAxiosError } from 'axios';
import type { CalculateResultProps } from './types';

function App() {
  const headerFormRef = useRef<RecipeHeaderFormRef>(null);
  const supplyFormRef = useRef<SupplyFormRef>(null);
  const controlFormRef = useRef<ControlFormRef>(null);
  const { mutateAsync: createRecipe, /* isPending */ } = useCreateRecipe();
  const [gainResult, setGainResult] = useState<CalculateResultProps>({
    breadsPerKgWeighing: 0,
    breadWeightKgPerUnit: 0,
    gainRetailPerTotalBreads: 0,
    gainWholesalePerTotalBreads: 0,
    totalBreadsPerWeighing: 0,
    totalDough: 0,
    totalWeighingsCount: 0,
  })
  
  const handleSubmit = async () => {
    try {
      if (!headerFormRef.current || !supplyFormRef.current || !controlFormRef.current) {
        return;
      }
      const headerData = await headerFormRef.current?.submitForm();
      const suppliesData = await supplyFormRef.current?.submitForm();
      const controlData = await controlFormRef.current.submitForm();
      const createRecipePayload = recipeMap.toService({ controlData, headerData, suppliesData })
      const response = await createRecipe(createRecipePayload);
      if (response && response.success) {
        setGainResult({
          breadWeightKgPerUnit: response.result.breadWeightKgPerUnit,
          totalDough: response.result.totalDough,
          totalWeighingsCount: response.result.totalWeighingsCount,
          totalBreadsPerWeighing: response.result.totalBreadsPerWeighing,
          breadsPerKgWeighing: response.result.breadsPerKgWeighing,
          gainRetailPerTotalBreads: response.result.gainRetailPerTotalBreads,
          gainWholesalePerTotalBreads: response.result.gainWholesalePerTotalBreads,
        });
      }
      toaster.create({
        title: 'Receta guardada exitosamente',
        type: 'success',
        closable: true,
        duration: 3000,
      });
    } catch (error: any) {
      const description = isAxiosError(error) ? error.response?.data.error : error.message || 'Error inesperado';
      console.log("Error creating recipe -> ", description);
      toaster.create({
        title: 'Error al guardar la receta',
        description,
        type: 'error',
        closable: true,
        duration: 3000,
      });
    }
  };

  return (
    <Provider>
      <Toaster />
      <Flex minH="100vh" align="center" justify="center" wrap="wrap-reverse">
        <Card.Root w={{ base: '98.6667vw', sm: '70rem' }} h="100%" p={8}>
          {/* Título centrado arriba */}
          <RecipeHeaderForm ref={headerFormRef} defaultValues={{ name: 'Receta', targetProduct: 'Francés', productionStage: '1° Tanda' }} />
          <Flex direction="column" gap={8} width="100%" justify="center">
            {/* Sección 1 */}
            <Card.Root w="100%" position="relative" boxShadow="md">
              <Card.Header m={0} p={3} fontWeight={'bold'}>
                Insumos
              </Card.Header>
              <Card.Body pt={2}>
                <SupplyForm ref={supplyFormRef} defaultValues={suppliesDefaultValues} />
              </Card.Body>
            </Card.Root>
            {/* Sección 2 */}
            <ControlForm ref={controlFormRef} defaultValues={{ weighingWeight: { unit: 'kg', weight: 2.1 } }}/>
            {/* Tabla de resultados */}
            <Card.Root
              h="100%"
              alignSelf={'center'}
              display={{ base: 'none', md: 'block' }}
            >
              <GainResultTable 
                {...gainResult} 
              />
            </Card.Root>
          </Flex>
          <Card.Footer justifyContent="flex-end" mt={4}>
            <Button
              bg={'#C67124'}
              color="#ffff"
              fontWeight={'bold'}
              // onClick={showResults}
              onClick={handleSubmit}
            >
              Guardar
            </Button>
            <Modal  {...gainResult} />
          </Card.Footer>
        </Card.Root>
      </Flex>
    </Provider>
  );
}

export default App;
